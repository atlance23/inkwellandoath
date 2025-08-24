package com.inkwellandoath.backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class Controller {
    @GetMapping("/posts")
    public String getPosts(@RequestParam(value = "id", defaultValue = "1") String id) {
        if (id != null) {
            return "{id: " + id + "}";
        } else {
            return "Id is null";
        }
    }
}
