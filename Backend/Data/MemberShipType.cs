using System.ComponentModel.DataAnnotations;

public class MembershipType
{
    [Key]  // Marking MembershipID as the primary key
    public int MembershipID { get; set; }
    public string Name { get; set; }
    public int MembershipPeriod { get; set; }
    public decimal SignupFee { get; set; }
    public string URL { get; set; }
}