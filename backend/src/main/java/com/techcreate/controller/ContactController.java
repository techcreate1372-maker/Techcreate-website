package com.techcreate.controller;

import com.techcreate.dto.ApiResponse;
import com.techcreate.dto.ContactRequest;
import com.techcreate.entity.ContactMessage;
import com.techcreate.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class ContactController {
    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @GetMapping("/health")
    public ApiResponse health() {
        return new ApiResponse("TechCreate API is running.", null);
    }

    @PostMapping("/contacts")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse createContact(@Valid @RequestBody ContactRequest request) {
        ContactMessage saved = contactService.save(request);
        return new ApiResponse("Thanks! Your message has been received.", saved.getId());
    }
}
