using System;
using System.ComponentModel.DataAnnotations;

namespace MekanlarinDiliAPI.Models
{
    public class Post
    {
        public int Id { get; set; }

        [Required]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Content { get; set; } = string.Empty;

        public string ImageUrl { get; set; } = string.Empty;

        public string Category { get; set; } = "Modern";

        public string Author { get; set; } = "Zeynep Işık";

        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}