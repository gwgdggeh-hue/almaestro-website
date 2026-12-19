/* ==========================================================================
   MADAR — library catalog (books and study notes)
   Same idea as apps.js: one entry per approved item.

   Fields
     id       required  unique slug
     title    required  title
     author   optional  author or teacher
     type     optional  "book" | "notes" | "study"
     summary  optional  one line
     cover    optional  path or https URL, 3:4 portrait
     fileUrl  optional  https link to the file
     hidden   optional  true to keep an entry unpublished
   ========================================================================== */
window.MADAR_LIBRARY = [];
