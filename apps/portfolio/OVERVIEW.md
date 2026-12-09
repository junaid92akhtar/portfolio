# Junaid Akhtar — Portfolio

A personal portfolio for Junaid Akhtar, a web developer and graphic designer based in India. It presents his background, experience, projects, services, and tools, and lets visitors send an enquiry through a contact form that is saved to the Contact Messages table. All portfolio content is in `src/data.ts` for easy editing.

Project cover images can be placed in `public/projects/` and referenced from their entry in `src/data.ts` with an `image` path such as `/projects/anjuman-e-huda.jpg`. Projects without an image keep their generated gradient cover.

Testimonial text, attribution, and stats are also stored in `src/data.ts`. To add a testimonial photo later, place it in `public/testimonials/` and set its `photo` path (for example, `/testimonials/collaborator.jpg`); without a photo, the testimonial initials are shown.
