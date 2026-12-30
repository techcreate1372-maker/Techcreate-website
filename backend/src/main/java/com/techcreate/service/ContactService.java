package com.techcreate.service;

import com.techcreate.dto.ContactRequest;
import com.techcreate.entity.ContactMessage;
import com.techcreate.repository.ContactMessageRepository;
import org.springframework.stereotype.Service;

@Service
public class ContactService {
    private final ContactMessageRepository repository;

    public ContactService(ContactMessageRepository repository) {
        this.repository = repository;
    }

    public ContactMessage save(ContactRequest request) {
        ContactMessage contact = new ContactMessage();
        contact.setName(request.name().trim());
        contact.setEmail(request.email().trim().toLowerCase());
        contact.setSubject(request.subject().trim());
        contact.setMessage(request.message().trim());
        return repository.save(contact);
    }
}
