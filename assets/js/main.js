const STUDENT_PROFILE = {
  name: "Saad Mraouni",
  title: "Étudiant en Marketing Digital et Expérience Utilisateur",
  phone: "+212642857968",
  email: "saadmraouni28@gmail.com",
  location: "Dakhla, Maroc",
  github: "https://github.com/featkz",
  linkedin: "https://www.linkedin.com/in/saad-mraouni-1a63223a1"
};

document.addEventListener("DOMContentLoaded", () => {
  // Populate Navbar
  const navBrand = document.getElementById("nav-brand");
  if (navBrand) navBrand.textContent = STUDENT_PROFILE.name;
  
  const navGithub = document.getElementById("nav-github");
  if (navGithub) navGithub.href = STUDENT_PROFILE.github;
  
  const navLinkedin = document.getElementById("nav-linkedin");
  if (navLinkedin) navLinkedin.href = STUDENT_PROFILE.linkedin;

  // Populate Hero
  const heroName = document.getElementById("hero-name");
  if (heroName) {
    const firstName = STUDENT_PROFILE.name.split(' ')[0];
    heroName.textContent = firstName;
  }
  
  const heroTitle = document.getElementById("hero-title");
  if (heroTitle) {
    heroTitle.innerHTML = STUDENT_PROFILE.title.replace(' et ', '<br>et ');
  }
  
  const heroLocation = document.getElementById("hero-location");
  if (heroLocation) {
    const city = STUDENT_PROFILE.location.split(',')[0];
    heroLocation.textContent = city;
  }

  // Populate Contact & Footer
  const contactPhone = document.getElementById("contact-phone");
  if (contactPhone) contactPhone.textContent = `Téléphone: ${STUDENT_PROFILE.phone}`;

  const contactEmail = document.getElementById("contact-email");
  if (contactEmail) contactEmail.textContent = `Email: ${STUDENT_PROFILE.email}`;
  
  const contactLocation = document.getElementById("contact-location");
  if (contactLocation) contactLocation.textContent = `Adresse: ${STUDENT_PROFILE.location}`;

  const githubLink = document.getElementById("github-link");
  if (githubLink) githubLink.href = STUDENT_PROFILE.github;

  const linkedinLink = document.getElementById("linkedin-link");
  if (linkedinLink) linkedinLink.href = STUDENT_PROFILE.linkedin;
});
