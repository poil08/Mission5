using Microsoft.AspNetCore.Mvc;

namespace Mission5.Controllers;

public class HomeController : Controller
{
    public IActionResult Index() => View();        // Hobby page
    public IActionResult Calculator() => View();   // Tutor calculator page
}