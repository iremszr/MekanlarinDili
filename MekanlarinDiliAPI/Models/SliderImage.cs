namespace MekanlarinDiliAPI.Models
{
    public class SliderImage
    {
        public int Id { get; set; }
        public string ImageUrl { get; set; } = string.Empty; 
        public string Title { get; set; } = string.Empty;    
        public string Description { get; set; } = string.Empty; 
        public int Order { get; set; } = 0;              
    }
}