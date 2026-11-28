/* ==========================================================================
   BUSINESS INFO: edit this one block, save, and refresh the page.
   --------------------------------------------------------------------------
   Every name, phone number, address, email and link that shows on the site
   (header, hero, footer, contact page, Call buttons) is filled in from here.
   See README.md, "Step 1" and "SEO note" for the few spots in each page's
   <head> that you should also change (page title, description, schema).
   ========================================================================== */
window.SITE = {
  // ----- Business -----
  name:        "Your Lawn Care Co.",
  logoTop:     "YOUR",                 // small line above the logo name
  logoBottom:  "Lawn Care Co.",        // big line in the logo
  tagline:     "Weekly lawn care you never have to think about.",
  phone:       "(555) 123-4567",       // what people see
  phoneDigits: "+15551234567",         // what the Call button dials (no spaces)
  email:       "hello@example.com",
  city:        "Anytown",
  state:       "ST",
  address:     "123 Sample Street, Anytown, ST 00000",   // or leave "" to hide street address
  hours:       [["Mon to Fri", "7:00 am to 6:00 pm"], ["Saturday", "8:00 am to 2:00 pm"], ["Sunday", "Closed"]],
  towns:       ["Anytown", "Springfield", "Riverside", "Lakeview"],
  year:        new Date().getFullYear(),

  // ----- Quote form -----
  // Option A (easiest, no account): leave formEndpoint empty. The form opens the
  //          visitor's email app with the quote filled in, addressed to "email" above.
  // Option B (recommended): create a free Formspree form (formspree.io), then paste its
  //          URL here, like "https://formspree.io/f/abcdwxyz". Submissions are emailed to you.
  //          Any service that accepts a form POST works (Getform, Basin, Web3Forms, etc.).
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID",   // placeholder = Option A is used until you change it

  // ----- Demo switch (leave false on your real site) -----
  demoMode: false
};
