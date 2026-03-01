using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MekanlarinDiliAPI.Migrations
{
    public partial class InitialCreate : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // SQL'de tabloyu manuel (CREATE TABLE) oluşturduğun için burayı BOŞ bırakıyoruz.
            // Böylece Entity Framework tabloyu tekrar kurmaya çalışıp hata vermeyecek.
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Geri almak istersen tabloyu silecek komut burada kalabilir
            migrationBuilder.DropTable(
                name: "Posts");
        }
    }
}