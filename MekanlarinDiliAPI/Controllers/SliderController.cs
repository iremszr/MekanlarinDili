using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MekanlarinDiliAPI.Data;
using MekanlarinDiliAPI.Models;

namespace MekanlarinDiliAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SliderController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SliderController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<SliderImage>>> GetSliders()
        {
            return await _context.SliderImages.OrderBy(x => x.Order).ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<SliderImage>> PostSlider(SliderImage slider)
        {
            _context.SliderImages.Add(slider);
            await _context.SaveChangesAsync();
            return Ok(slider);
        }
    }
}