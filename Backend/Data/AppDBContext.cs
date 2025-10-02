using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Backend.Data {
   public class AppDBContext : IdentityDbContext<IdentityUser>
   {
        public AppDBContext(DbContextOptions options) : base(options)
        {
            
        }
   }
}