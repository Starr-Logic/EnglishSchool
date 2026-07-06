package com.example.controller;
import ch.qos.logback.core.model.Model;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
public class HomeController {

    @GetMapping("/")
    public String viewIndex(Model model){
        return "dashboard/index";
    }
    @GetMapping("/students")
    public String viewStudent(){
        return "students/student";
    }
    @GetMapping("/levels")
    public String viewLevel() {
        return "levels/level";
    }

    @GetMapping("/enrollments")
    public String viewEnrollment() {
        return "enrollments/enrollment";
    }
}
