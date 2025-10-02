using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Backend.Models;
using Backend.Mail;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AccountController : ControllerBase
    {
        private readonly UserManager<IdentityUser> _userManager;
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly IConfiguration _configuration;
        private readonly IEmailSender _emailSender;

        public AccountController(UserManager<IdentityUser> userManager, RoleManager<IdentityRole> roleManager, IConfiguration configuration, IEmailSender emailSender)
        {
            _userManager = userManager;
            _roleManager = roleManager;
            _configuration = configuration;
            _emailSender = emailSender;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] Register model)
        {
            // Step 1: Generate a token with necessary information
            var claims = new List<Claim>
            {
                new Claim("Email", model.Email),
                new Claim("Password", model.Password),
                new Claim("Name", model.Name),
                new Claim("Gender", model.Gender),
                new Claim("PhoneNumber", model.PhoneNumber),
                new Claim("Address", model.Address),
            };

            if (model.BirthdayDate.HasValue)
            {
                claims.Add(new Claim("BirthdayDate", model.BirthdayDate.Value.ToString("yyyy-MM-dd")));
            }

            var jwtKey = _configuration["Jwt:Key"];
            if (string.IsNullOrEmpty(jwtKey))
            {
                return BadRequest("JWT Key is missing in configuration.");
            }

            // Step 2: Create a JWT token containing the claims
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: _configuration["Jwt:Audience"],
                claims: claims,
                expires: DateTime.Now.AddMinutes(10), // Short expiration time for verification
                signingCredentials: creds
            );

            var tokenString = new JwtSecurityTokenHandler().WriteToken(token);

            // Step 3: Generate verification link with the token
            var verificationLink = Url.Action(
                action: "ConfirmEmail",
                controller: "Account",
                values: new { token = tokenString },
                protocol: Request.Scheme
            );

            // Step 4: Send the verification email
            if (string.IsNullOrEmpty(verificationLink))
            {
                return BadRequest("Verification link is missing.");
            }
            Console.WriteLine("Test1: " + verificationLink);

            await _emailSender.SendVerificationEmailAsync(model.Email, verificationLink);

            return Ok(new { message = "User registered successfully. Please check your email for the verification link." });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] Login model)
        {
            // Step 1: Find the user by username (convert to lowercase as per original code)
            var user = await _userManager.FindByEmailAsync(model.Username.ToLower());
            // Step 2: If the user doesn't exist, return Unauthorized
            if (user == null)
            {
                return Unauthorized();
            }

            // Step 3: Check the provided password
            var passwordValid = await _userManager.CheckPasswordAsync(user, model.Password);
            
            // Step 4: If password is incorrect, return Unauthorized
            if (!passwordValid)
            {
                return Unauthorized();
            }

            // Step 5: Get the user's roles
            var userRoles = await _userManager.GetRolesAsync(user);

            // Step 6: Create the claims for the JWT token
            var authClaims = new List<Claim>
            {
                new Claim(JwtRegisteredClaimNames.Sub, user.UserName!),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
            };

            // Add the user's roles as claims
            authClaims.AddRange(userRoles.Select(role => new Claim(ClaimTypes.Role, role)));
            
            // Get the expiration minutes from the configuration (ensure it's not null or invalid)
            var expiryMinutes = _configuration["Jwt:ExpiryMinutes"];
            if (string.IsNullOrEmpty(expiryMinutes) || !double.TryParse(expiryMinutes, out var expiry))
            {
                return BadRequest("Invalid expiry time configuration.");
            }

            // Step 7: Create the JWT token with the claims and expiration
            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                expires: DateTime.Now.AddMinutes(expiry),  // Use the parsed expiryMinutes to set the expiration
                claims: authClaims,
                signingCredentials: new SigningCredentials(
                    new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!)),
                    SecurityAlgorithms.HmacSha256
                )
            );

            return Ok(new 
            {
                token = new JwtSecurityTokenHandler().WriteToken(token),
                expiration = expiry * 60 // Expiration in seconds for the client-side
            });
        }

        [HttpGet("confirm-email")]
        public async Task<IActionResult> ConfirmEmail(string token)
        {
            if (string.IsNullOrEmpty(token))
            {
                return BadRequest("Token is missing.");
            }

            // Step 1: Validate the token
            var handler = new JwtSecurityTokenHandler();
            var jsonToken = handler.ReadToken(token) as JwtSecurityToken;
            if (jsonToken == null)
            {
                return BadRequest("Invalid token.");
            }

            // Step 2: Extract claims from the token
            var email = jsonToken?.Claims.FirstOrDefault(c => c.Type == "Email")?.Value;
            var password = jsonToken?.Claims.FirstOrDefault(c => c.Type == "Password")?.Value;
            var name = jsonToken?.Claims.FirstOrDefault(c => c.Type == "Name")?.Value;
            var gender = jsonToken?.Claims.FirstOrDefault(c => c.Type == "Gender")?.Value;
            var phoneNumber = jsonToken?.Claims.FirstOrDefault(c => c.Type == "PhoneNumber")?.Value;
            var address = jsonToken?.Claims.FirstOrDefault(c => c.Type == "Address")?.Value;
            var birthdayDate = jsonToken?.Claims.FirstOrDefault(c => c.Type == "BirthdayDate")?.Value;

            if (string.IsNullOrEmpty(email))
            {
                return BadRequest("Required claim(s) are missing.");
            }

            // Step 3: Create a new user using the email (instead of username)
            var user = new IdentityUser
            {
                UserName = email,  // Use the email as the username
                Email = email,
            };

            if(string.IsNullOrEmpty(password))
            {
                return BadRequest("Required Passowrd are missing.");
            }

            var createUserResult = await _userManager.CreateAsync(user, password);

            if (!createUserResult.Succeeded)
            {
                return BadRequest("User creation failed.");
            }

            // Step 4: Add claims to the user
            if (!string.IsNullOrEmpty(name))
            {
                await _userManager.AddClaimAsync(user, new Claim("Name", name));
            }

            if (!string.IsNullOrEmpty(gender))
            {
                await _userManager.AddClaimAsync(user, new Claim("Gender", gender));
            }

            if (!string.IsNullOrEmpty(phoneNumber))
            {
                await _userManager.AddClaimAsync(user, new Claim("PhoneNumber", phoneNumber));
            }

            if (!string.IsNullOrEmpty(address))
            {
                await _userManager.AddClaimAsync(user, new Claim("Address", address));
            }

            if (!string.IsNullOrEmpty(birthdayDate))
            {
                await _userManager.AddClaimAsync(user, new Claim("BirthdayDate", birthdayDate));
            }

            // Step 5: Confirm the email
            var confirmEmailResult = await _userManager.ConfirmEmailAsync(user, token);

            // Step 6: Add the user to the "Member" role
            var res = await _userManager.AddToRoleAsync(user, "member");

            if (!res.Succeeded)
            {
                return BadRequest("Failed to assign role.");
            }

            // Step 8: Redirect to login page
            return Redirect("http://localhost:3000/authentication/sign-in");
        }

        // [HttpPost("add-role")]
        // public async Task<IActionResult> AddRole([FromBody] string role)
        // {
        //     if (!await _roleManager.RoleExistsAsync(role))
        //     {
        //         var result = await _roleManager.CreateAsync(new IdentityRole(role));
        //         if (result.Succeeded)
        //         {
        //             return Ok(new { message = "Role added successfully" });
        //         }

        //         return BadRequest(result.Errors);
        //     }

        //     return BadRequest("Role already exists");
        // }

        // [HttpPost("assign-role")]
        // public async Task<IActionResult> AssignRole([FromBody] UserRole model)
        // {
        //     var user = await _userManager.FindByNameAsync(model.Username);
        //     if (user == null)
        //     {
        //         return BadRequest("User not found");
        //     }

        //     var result = await _userManager.AddToRoleAsync(user, model.Role);
        //     if (result.Succeeded)
        //     {
        //         return Ok(new { message = "Role assigned successfully" });
        //     }

        //     return BadRequest(result.Errors);
        // }
    }
}