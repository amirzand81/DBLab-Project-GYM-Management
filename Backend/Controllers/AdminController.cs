using Backend.Services; 
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Backend.Data;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    // [Authorize(Roles = "Admin")]
    [Route("api/[controller]")]
    [ApiController]
    public class AdminController : ControllerBase
    {
        private readonly AdminService _adminService;
        private readonly AppDBContext _context;

        // Constructor to inject AdminService
        public AdminController(AdminService adminService, AppDBContext context)
        {
            _adminService = adminService ?? throw new ArgumentNullException(nameof(adminService));
            _context = context;
        }

        [HttpGet("tot-payments")]
        public async Task<IActionResult> GetTotPayments()
        {
            try
            {
                var users = await _adminService.GetPayments();

                return Ok(users);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Internal server error: " + ex.Message);
            }
        }

        [HttpGet("tot-signup")]
        public async Task<IActionResult> GetTotalSignups()
        {
            try
            {
                var users = await _adminService.GetSignupsMonthly();

                return Ok(users);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Internal server error: " + ex.Message);
            }
        }

        [HttpGet("char3")]
        public async Task<IActionResult> GetChar3Method()
        {
            try
            {
                var users = await _adminService.GetChar3();

                return Ok(users);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Internal server error: " + ex.Message);
            }
        }

        [HttpGet("tot-attendance")]
        public async Task<IActionResult> GetTotalAttendances()
        {
            try
            {
                var users = await _adminService.GetTotalAttendancesPerDayThisWeek();

                return Ok(users);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Internal server error: " + ex.Message);
            }
        }


        [HttpGet("gym-geometry")]
        public async Task<IActionResult> GetGeometry()
        {
            try
            {
                var users = await _adminService.GetGymGeometry();

                return Ok(users);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Internal server error: " + ex.Message);
            }
        }

        public class User
        {
            public Guid UserId { get; set; }
            public string Name { get; set; }
            public string Gender { get; set; }
            public string PhoneNumber { get; set; }
            public string Address { get; set; }
            public DateTime BirthdayDate { get; set; }
        }
       
        [HttpGet("users")]
        public async Task<IActionResult> GetUsers()
        {
            try
            {
                var users = await _adminService.GetAllUsers();

                return Ok(users);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Internal server error: " + ex.Message);
            }
        }

        [HttpGet("user/{UserId}")]
        public async Task<IActionResult> GetUser(string UserId)
        {
            try
            {
                var user = await _adminService.GetUser(UserId);

                return Ok(user);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Internal server error: " + ex.Message);
            }
        }

        [HttpDelete("user-delete")]
        public async Task<IActionResult> DeleteMembershipTypes([FromBody] string UserId)
        {
            try
            {
                var result = await _adminService.DeleteUser(UserId);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Internal server error: " + ex.Message);
            }
        }    
    
        // Endpoint to get all statistics data
        [HttpGet("4charts")]
        public async Task<IActionResult> Get()
        {
            try
            {
                var members = await _adminService.GetWeeklyMemberCountsAsync();
                var instructors = await _adminService.GetInstructorJoinCountsAsync();
                var attendances = await _adminService.GetTodayAndYesterdayAttendancesAsync();
                var payments = await _adminService.GetPaymentCountsAsync();

                var result = new
                {
                    members,      // Weekly Member Counts
                    instructors,  // Instructor Join Counts
                    attendances,  // Today's and Yesterday's Attendances
                    payments      // Today's and Yesterday's Payments
                };

                return new JsonResult(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Internal server error: " + ex.Message);
            }
        }

        public class MembershipFilter
        {
            public int MembershipID { get; set; }
            public string Name { get; set; }
            public int? Fee { get; set; }
            public int? Period { get; set; }
            public string? URL { get; set; }
        }

        [HttpGet("membership-types")]
        public async Task<IActionResult> GetMembershipTypes()
        {
            try
            {
                var members = await _adminService.GetAllMemberShipTypes();

                return Ok(members);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Internal server error: " + ex.Message);
            }
        }

        [HttpPost("membership-types-add")]
        public async Task<IActionResult> AddMembershipTypes([FromBody] MembershipFilter param)
        {
            try
            {
                var members = await _adminService.InsertNewMemberShipType(param.Name, param.Fee, param.Period, param.URL);
                return Ok(members);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Internal server error: " + ex.Message);
            }
        }
        
        [HttpPut("membership-types-edit")]
        public async Task<IActionResult> EditMembershipTypes([FromBody] MembershipFilter param)
        {
            try
            {
                var members = await _adminService.UpdatetNewMemberShipType(param.MembershipID, param.Name, param.Fee, param.Period, param.URL);
                return Ok(members);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Internal server error: " + ex.Message);
            }
        }    
        
        [HttpDelete("membership-types-delete")]
        public async Task<IActionResult> DeleteMembershipTypes([FromBody] int MembershipID)
        {
            try
            {
                var members = await _adminService.DeleteMemberShipType(MembershipID);
                return Ok(members);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Internal server error: " + ex.Message);
            }
        }    
    }
}
