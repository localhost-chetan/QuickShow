using Microsoft.AspNetCore.Mvc;

namespace QuickShow.Web.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PingController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok("Pong");
    }
}
