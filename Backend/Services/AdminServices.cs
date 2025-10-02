using Microsoft.Data.SqlClient;
using Newtonsoft.Json;
using System.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http.HttpResults;

namespace Backend.Services
{
    public class AdminService
    {
        private readonly string _connectionString;
        public AdminService(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("Default");

            if (string.IsNullOrEmpty(_connectionString))
            {
                throw new InvalidOperationException("Connection string is not set in the configuration.");
            }
        }
        
        public async Task<object> GetPayments()
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    string query = @"
                        SELECT u.ClaimValue, p.Date_Time, p.Amount 
                        FROM Payment p
                        INNER JOIN AspNetUserClaims u
                        ON p.UserID = u.UserId
                        WHERE u.ClaimType = 'Name'";

                    // Create the SqlCommand object to execute the query
                    SqlCommand cmd = new SqlCommand(query, conn);

                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    var resultList = new List<Dictionary<string, object>>();

                    foreach (DataRow row in dt.Rows)
                    {
                        var rowDict = new Dictionary<string, object>();
                        
                        foreach (DataColumn column in dt.Columns)
                        {
                            rowDict[column.ColumnName] = row[column];
                        }

                        resultList.Add(rowDict);
                    }

                    return resultList;
                }
                catch (Exception ex)
                {
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }

        public async Task<object> GetChar3()
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    SqlCommand cmd = new SqlCommand("EXEC GetChar3", conn);

                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    var resultList = new List<Dictionary<string, object>>();

                    foreach (DataRow row in dt.Rows)
                    {
                        var rowDict = new Dictionary<string, object>();
                        
                        foreach (DataColumn column in dt.Columns)
                        {
                            rowDict[column.ColumnName] = row[column];
                        }

                        resultList.Add(rowDict);
                    }

                    return resultList;
                }
                catch (Exception ex)
                {
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }

        public async Task<object> GetSignupsMonthly()
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    SqlCommand cmd = new SqlCommand("EXEC GetSignupsByMonth", conn);

                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    var resultList = new List<Dictionary<string, object>>();

                    foreach (DataRow row in dt.Rows)
                    {
                        var rowDict = new Dictionary<string, object>();
                        
                        foreach (DataColumn column in dt.Columns)
                        {
                            rowDict[column.ColumnName] = row[column];
                        }

                        resultList.Add(rowDict);
                    }

                    return resultList;
                }
                catch (Exception ex)
                {
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }

        public async Task<object> GetGymGeometry()
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    SqlCommand cmd = new SqlCommand("EXEC GetGymMetrics", conn);
                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    // Convert DataTable to a List of Dictionaries (or objects)
                    var resultList = new List<Dictionary<string, object>>();

                    foreach (DataRow row in dt.Rows)
                    {
                        var rowDict = new Dictionary<string, object>();
                        
                        foreach (DataColumn column in dt.Columns)
                        {
                            rowDict[column.ColumnName] = row[column];
                        }

                        resultList.Add(rowDict);
                    }

                    return resultList;
                }
                catch (Exception ex)
                {
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }
                
        public async Task<object> GetTotalAttendancesPerDayThisWeek()
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    SqlCommand cmd = new SqlCommand("EXEC GetTotalAttendancesPerDayThisWeek", conn);

                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    var resultList = new List<Dictionary<string, object>>();

                    foreach (DataRow row in dt.Rows)
                    {
                        var rowDict = new Dictionary<string, object>();
                        
                        foreach (DataColumn column in dt.Columns)
                        {
                            rowDict[column.ColumnName] = row[column];
                        }

                        resultList.Add(rowDict);
                    }

                    return resultList;
                }
                catch (Exception ex)
                {
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }

        public async Task<object> GetUser(string UserId)
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    SqlCommand cmd = new SqlCommand(
                        "select * FROM Users WHERE UserId = @UserId", conn);

                    cmd.Parameters.AddWithValue("@UserId", UserId);

                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    var resultList = new List<Dictionary<string, object>>();

                    foreach (DataRow row in dt.Rows)
                    {
                        var rowDict = new Dictionary<string, object>();
                        
                        foreach (DataColumn column in dt.Columns)
                        {
                            rowDict[column.ColumnName] = row[column];
                        }

                        resultList.Add(rowDict);
                    }

                    return resultList;
                }
                catch (Exception ex)
                {
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }

        public async Task<object> DeleteUser(string UserId)
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    SqlCommand cmd = new SqlCommand(
                        "DELETE FROM AspNetUserClaims " +
                        "WHERE UserId = @UserId;\n" + 
                        "DELETE FROM AspNetUsers " +
                        "WHERE Id = @UserId", conn);

                    cmd.Parameters.AddWithValue("@UserId", UserId);

                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    return new EmptyResult();
                }
                catch (Exception ex)
                {
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }

        public async Task<object> GetAllUsers()
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    SqlCommand cmd = new SqlCommand("EXEC GetUserTypes", conn);
                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    // Convert DataTable to a List of Dictionaries (or objects)
                    var resultList = new List<Dictionary<string, object>>();

                    foreach (DataRow row in dt.Rows)
                    {
                        var rowDict = new Dictionary<string, object>();
                        
                        foreach (DataColumn column in dt.Columns)
                        {
                            rowDict[column.ColumnName] = row[column];
                        }

                        resultList.Add(rowDict);
                    }

                    return resultList;
                }
                catch (Exception ex)
                {
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }
        
        public async Task<object> UpdatetNewMemberShipType(int MembershipID, string name, int? fee, int? period, string url)
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    if(fee <= 0 || period <= 0)
                    {
                        throw new Exception("Invalid Fee or Period");
                    }

                    // Open the connection
                    await conn.OpenAsync();

                    SqlCommand cmd = new SqlCommand(
                        "UPDATE MembershipType " +
                        "SET Name = @Name, " +
                        "MembershipPeriod = @Period, " +
                        "SignupFee = @Fee, " +
                        "URL = @URL " +
                        "WHERE MembershipID = @MembershipID", conn);

                    // Add parameters to the command
                    cmd.Parameters.AddWithValue("@Name", name ?? (object)DBNull.Value);
                    cmd.Parameters.AddWithValue("@Period", period ?? (object)DBNull.Value);
                    cmd.Parameters.AddWithValue("@Fee", fee ?? (object)DBNull.Value);
                    cmd.Parameters.AddWithValue("@URL", url ?? (object)DBNull.Value);
                    cmd.Parameters.AddWithValue("@MembershipID", MembershipID);

                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));
                    return new EmptyResult();
                }
                catch (Exception ex)
                {
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }
        
        public async Task<object> DeleteMemberShipType(int MembershipID)
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    SqlCommand cmd = new SqlCommand(
                        "DELETE FROM MembershipType " +
                        "WHERE MembershipID = @MembershipID", conn);

                    cmd.Parameters.AddWithValue("@MembershipID", MembershipID);

                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    return new EmptyResult();
                }
                catch (Exception ex)
                {
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }
   
        public async Task<object> InsertNewMemberShipType(string name, int? fee, int? period, string url)
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    if(fee <= 0 || period <= 0)
                    {
                        throw new Exception("Invalid Fee or Period");
                    }
                    // Open the connection
                    await conn.OpenAsync();

                    SqlCommand cmd = new SqlCommand("INSERT INTO MembershipType (Name, SignupFee, MembershipPeriod, URL) VALUES (@Name, @Fee, @Period, @URL);", conn);

                    cmd.Parameters.AddWithValue("@Name", name);
                    cmd.Parameters.AddWithValue("@Fee", fee);
                    cmd.Parameters.AddWithValue("@Period", period);
                    cmd.Parameters.AddWithValue("@URL", url);

                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    // Convert DataTable to a List of Dictionaries (or objects)
                    var resultList = new List<Dictionary<string, object>>();

                    foreach (DataRow row in dt.Rows)
                    {
                        var rowDict = new Dictionary<string, object>();
                        
                        foreach (DataColumn column in dt.Columns)
                        {
                            rowDict[column.ColumnName] = row[column];
                        }

                        resultList.Add(rowDict);
                    }

                    return resultList;
                }
                catch (Exception ex)
                {
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }
        
        public async Task<object> GetAllMemberShipTypes()
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    SqlCommand cmd = new SqlCommand("Select * from MemberShipType", conn);
                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    // Convert DataTable to a List of Dictionaries (or objects)
                    var resultList = new List<Dictionary<string, object>>();

                    foreach (DataRow row in dt.Rows)
                    {
                        var rowDict = new Dictionary<string, object>();
                        
                        foreach (DataColumn column in dt.Columns)
                        {
                            rowDict[column.ColumnName] = row[column];
                        }

                        resultList.Add(rowDict);
                    }

                    return resultList;
                }
                catch (Exception ex)
                {
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }
        
        public async Task<object> GetPaymentCountsAsync()
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    // Prepare the SQL command to execute the function GetPaymentCounts
                    SqlCommand cmd = new SqlCommand("SELECT * FROM dbo.GetPaymentCounts()", conn);

                    // Create a DataAdapter to execute the command and fill a DataTable
                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    // Check if we have any rows and retrieve the values
                    if (dt.Rows.Count > 0)
                    {
                        // Handle possible null values with DBNull.Value
                        string todayPayments = dt.Rows[0]["TodayPayments"] == DBNull.Value ? "0" : dt.Rows[0]["TodayPayments"].ToString();
                        string yesterdayPayments = dt.Rows[0]["YesterdayPayments"] == DBNull.Value ? "0" : dt.Rows[0]["YesterdayPayments"].ToString();
                        
                        int todayPaymentsInt = int.TryParse(todayPayments, out var today) ? today : 0;
                        int yesterdayPaymentsInt = int.TryParse(yesterdayPayments, out var yesterday) ? yesterday : 0;
                        
                        int percentageIncrease = 0;
                        
                        // Handle edge cases where the previous value is 0
                        if (yesterdayPaymentsInt == 0)
                        {
                            percentageIncrease = todayPaymentsInt == 0 ? 0 : 100; // If yesterday is 0, handle it as 100% if todayPayments is not 0
                        }
                        else
                        {
                            // Calculate percentage increase as normal
                            percentageIncrease = ((todayPaymentsInt - yesterdayPaymentsInt) * 100) / yesterdayPaymentsInt;
                        }

                        // Format the percentage with a "+" if positive
                        string formattedPercentage = percentageIncrease > 0 ? $"+{percentageIncrease}%" : percentageIncrease.ToString() + "%";

                        // Create the result as an anonymous object
                        var result = new[] { yesterdayPayments, todayPayments, formattedPercentage };

                        return result;
                    }
                    else
                    {
                        return "No data found.";
                    }
                }
                catch (Exception ex)
                {
                    // Catch SQL-related exceptions and throw a more specific error
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }
        
        public async Task<Object> GetTodayAndYesterdayAttendancesAsync()
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    // Prepare the SQL command to execute the function GetTodayAndYesterdayAttendances
                    SqlCommand cmd = new SqlCommand("SELECT * FROM dbo.GetTodayAndYesterdayAttendances()", conn);

                    // Create a DataAdapter to execute the command and fill a DataTable
                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    // Check if we have any rows and retrieve the values
                    if (dt.Rows.Count > 0)
                    {
                        // Handle possible null values with DBNull.Value
                        string todayAttendances = dt.Rows[0]["TodayAttendances"] == DBNull.Value ? "0" : dt.Rows[0]["TodayAttendances"].ToString();
                        string yesterdayAttendances = dt.Rows[0]["YesterdayAttendances"] == DBNull.Value ? "0" : dt.Rows[0]["YesterdayAttendances"].ToString();
                        
                        int todayAttendancesInt = int.TryParse(todayAttendances, out var today) ? today : 0;
                        int yesterdayAttendancesInt = int.TryParse(yesterdayAttendances, out var yesterday) ? yesterday : 0;
                        
                        int percentageIncrease = 0;
                        
                        // Handle edge cases where the previous value is 0
                        if (yesterdayAttendancesInt == 0)
                        {
                            percentageIncrease = todayAttendancesInt == 0 ? 0 : 100; // If yesterday is 0, handle it as 100% if todayAttendances is not 0
                        }
                        else
                        {
                            // Calculate percentage increase as normal
                            percentageIncrease = ((todayAttendancesInt - yesterdayAttendancesInt) * 100) / yesterdayAttendancesInt;
                        }

                        // Format the percentage with a "+" if positive
                        string formattedPercentage = percentageIncrease > 0 ? $"+{percentageIncrease}%" : percentageIncrease.ToString() + "%";

                        var result = new[] { yesterdayAttendances, todayAttendances, formattedPercentage };

                        return result;
                    }
                    else
                    {
                        return "No data found.";
                    }
                }
                catch (Exception ex)
                {
                    // Catch SQL-related exceptions and throw a more specific error
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }

        public async Task<Object> GetInstructorJoinCountsAsync()
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    // Prepare the SQL command to execute the function GetInstructorJoinCounts
                    SqlCommand cmd = new SqlCommand("SELECT * FROM dbo.GetInstructorJoinCounts()", conn);

                    // Create a DataAdapter to execute the command and fill a DataTable
                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    // Check if we have any rows and retrieve the values
                    if (dt.Rows.Count > 0)
                    {
                        // Handle possible null values with DBNull.Value
                        string last30DaysInstructors = dt.Rows[0]["Last30DaysInstructors"] == DBNull.Value ? "0" : dt.Rows[0]["Last30DaysInstructors"].ToString();
                        string preLast30DaysInstructors = dt.Rows[0]["PreLast30DaysInstructors"] == DBNull.Value ? "0" : dt.Rows[0]["PreLast30DaysInstructors"].ToString();
                        
                        int last30DaysInstructorsInt = int.TryParse(last30DaysInstructors, out var last30) ? last30 : 0;
                        int preLast30DaysInstructorsInt = int.TryParse(preLast30DaysInstructors, out var preLast30) ? preLast30 : 0;
                        
                        int percentageIncrease = 0;
                        
                        // Calculate the percentage increase
                        if (preLast30DaysInstructorsInt > 0)
                        {
                            percentageIncrease = ((last30DaysInstructorsInt - preLast30DaysInstructorsInt) * 100) / preLast30DaysInstructorsInt;
                        }

                        // Format the percentage with a "+" if positive
                        string formattedPercentage = percentageIncrease > 0 ? $"+{percentageIncrease}%" : percentageIncrease.ToString() + "%";

                        var result = new[] { preLast30DaysInstructors, last30DaysInstructors, formattedPercentage };

                        return result;
                    }
                    else
                    {
                        return "No data found.";
                    }
                }
                catch (Exception ex)
                {
                    // Catch SQL-related exceptions and throw a more specific error
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }

        public async Task<Object> GetWeeklyMemberCountsAsync()
        {
            // Initialize the SQL connection with the connection string
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                try
                {
                    // Open the connection
                    await conn.OpenAsync();

                    // Prepare the SQL command to execute the function GetWeeklyMemberCounts
                    SqlCommand cmd = new SqlCommand("SELECT * FROM dbo.GetWeeklyMemberCounts()", conn);

                    // Create a DataAdapter to execute the command and fill a DataTable
                    SqlDataAdapter da = new SqlDataAdapter(cmd);
                    DataTable dt = new DataTable();

                    // Use Task.Run to make the operation async
                    await Task.Run(() => da.Fill(dt));

                    // Check if we have any rows and retrieve the values
                    if (dt.Rows.Count > 0)
                    {
                        // Handle possible null values with DBNull.Value
                        string prevWeekMembers = dt.Rows[0]["PrevWeekMembers"] == DBNull.Value ? "0" : dt.Rows[0]["PrevWeekMembers"].ToString();
                        string lastWeekMembers = dt.Rows[0]["LastWeekMembers"] == DBNull.Value ? "0" : dt.Rows[0]["LastWeekMembers"].ToString();
                        
                        int prevWeekMembersInt = int.TryParse(prevWeekMembers, out var prev) ? prev : 0;
                        int lastWeekMembersInt = int.TryParse(lastWeekMembers, out var last) ? last : 0;
                        int percentageIncrease = 0;
                            
                        percentageIncrease = ((lastWeekMembersInt - prevWeekMembersInt) * 100) / prevWeekMembersInt;

                        // Format the percentage with a "+" if positive
                        string formattedPercentage = percentageIncrease > 0 ? $"+{percentageIncrease}%" : percentageIncrease.ToString() + "%";

                        var result = new[] { prevWeekMembers, lastWeekMembers, formattedPercentage };

                        return result;
                    }
                    else
                    {
                        return "No data found.";
                    }
                }
                catch (Exception ex)
                {
                    // Catch SQL-related exceptions and throw a more specific error
                    throw new Exception("Error executing SQL query: " + ex.Message);
                }
            }
        }
    }
}
