namespace Backend.Models {
   public class Register
   {
      public string Username {get; set;} = string.Empty;
      public string Email {get; set;} = string.Empty;
      public string Password {get; set;} = string.Empty;
      public required string Name { get; set; }
      public required string Gender { get; set; }
      public required string PhoneNumber { get; set; }
      public required string Address { get; set; }
      public DateTime? BirthdayDate { get; set; }
   }
}

