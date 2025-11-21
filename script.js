// Données du CV - À personnaliser
const cvData = {
    // Informations personnelles
    mission: "Développeur Web passionné par la création de solutions innovantes et performantes",
    parcours: "Titulaire du BEPC (2017-2018) et du Baccalauréat Scientifique Série C (2022), j'ai ensuite suivi une formation en Marketing Digital / E-commerce, avant d'obtenir un Bac+2 en Génie Informatique. Sur le plan professionnel, j'ai travaillé dans un cybercafé, où je réalisais la saisie et le tirage de documents. En 2025, j'ai effectué un stage de trois mois à l'entreprise SASI, durant lequel j'ai participé à la création de leur plateforme web. Ce parcours m'a permis de développer des compétences solides en informatique, en développement web et en marketing digital.",
    formation: "Technicien Supérieur – Génie Informatique (Bac+2) à l'INPTIC",
    keySkills: ["Développement Web", "Marketing Digital", "E-commerce", "Mathématiques & Physique"],
    interests: "Enseignement (répétiteur en Maths, Physique, Philosophie, Français, Histoire-Géographie), Développement Web, Technologies",
    
    // Compétences techniques
    technicalSkills: [
        "JavaScript", "PHP", "Laravel", "React", "HTML/CSS",
        "Node.js", "SQL", "Flutter", "Git"
    ],
    
    // Soft skills
    softSkills: [
        "Communication", "Travail en équipe", "Enseignement",
        "Résolution de problèmes", "Adaptabilité", "Mathématiques & Physique"
    ],
    
    // Projets
    projects: [
        {
            title: "Plateforme Web SASI",
            description: "Application web complète développée pour l'entreprise SASI. Plateforme incluant un système d'authentification, un tableau de bord, un formulaire de contact et une interface utilisateur moderne.",
            technologies: ["Laravel", "PHP", "JavaScript", "HTML/CSS", "SQL"],
            images: [
                "capture ecran d'accueil.png",
                "tableau de bord.png",
                "capture form contact.png",
                "page de connexion .jpg",
                "Capture d'écran remabox.png"
            ],
            github: "https://github.com/Tristan-NK",
            demo: "" // L'utilisateur pourra ajouter le lien plus tard
        }
    ],
    
    // Expériences professionnelles
    experiences: [
        {
            company: "Entreprise SASI",
            role: "Stagiaire Développeur Web",
            duration: "Août 2025 - Septembre 2025 (3 mois)",
            missions: [
                "Création de la plateforme web / application web de l'entreprise",
                "Développement de fonctionnalités complètes",
                "Mise en place du système d'authentification",
                "Création du tableau de bord et des interfaces utilisateur"
            ]
        },
        {
            company: "Cybercafé",
            role: "Employé",
            duration: "Période non spécifiée",
            missions: [
                "Saisie de documents",
                "Tirages et impressions",
                "Assistance clientèle informatique"
            ]
        },
        {
            company: "Répétiteur Indépendant",
            role: "Chargé de cours",
            duration: "En cours",
            missions: [
                "Enseignement des Mathématiques",
                "Enseignement de la Physique",
                "Enseignement de la Philosophie",
                "Enseignement du Français",
                "Enseignement de l'Histoire-Géographie"
            ]
        }
    ],
    
    // Formations et certifications
    certifications: [
        {
            title: "Technicien Supérieur – Génie Informatique (Bac+2)",
            school: "Institut National de la Poste des Technologies de l'Information et de la Communication (INPTIC)",
            date: "2024-2025"
        },
        {
            title: "Formation en Marketing Digital / E-commerce",
            school: "Formation professionnelle",
            date: "Après 2022"
        },
        {
            title: "Baccalauréat Scientifique – Série C (Mathématiques & Physique)",
            school: "Lycée",
            date: "2021-2022"
        },
        {
            title: "Brevet d'Études du Premier Cycle (BEPC)",
            school: "Collège",
            date: "2017-2018"
        }
    ],
    
    // Contact
    contact: {
        email: "tristannkoghe7@gmail.com",
        phone: "+241 62 02 57 68",
        phone2: "+241 74 40 54 39",
        linkedin: "https://www.linkedin.com/in/tristan-nkoghe-ab5465375",
        github: "https://github.com/Tristan-NK",
        facebook: "https://www.facebook.com/share/1BxEh4w28F/?mibextid=wwXIfr",
        tiktok: "https://www.tiktok.com/@tris_nk1809?_r=1&_t=ZM-91aHBJM8PNM",
        snapchat: "https://snapchat.com/t/q4ZEzI27",
        instagram: "https://www.instagram.com/cosinuss.n.g?igsh=NzByM2praHVsY2d3",
        whatsapp: "https://wa.me/message/USBIEQBVPSLUI1"
    }
};

// Fonction d'initialisation
document.addEventListener('DOMContentLoaded', function() {
    console.log('CV chargé avec succès');
    
    // Initialisation des fonctionnalités
    initNavigation();
    initScrollAnimations();
    initSmoothScroll();
    populateCVData();
    initYear();
});

// Navigation mobile
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Fermer le menu au clic sur un lien
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
    
    // Navbar au scroll
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
}

// Animation au scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                // Animer les éléments enfants
                const cards = entry.target.querySelectorAll('.project-card, .experience-item, .certification-card, .skill-item');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observer les sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // Observer les cartes individuellement
    document.querySelectorAll('.project-card, .experience-item, .certification-card').forEach(card => {
        observer.observe(card);
    });
}

// Scroll fluide
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Compensation pour la navbar fixe
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Remplir les données du CV
function populateCVData() {
    // Mission
    const missionText = document.getElementById('mission-text');
    if (missionText) missionText.textContent = cvData.mission;
    
    // À propos
    const parcoursText = document.getElementById('parcours-text');
    if (parcoursText) parcoursText.textContent = cvData.parcours;
    
    const formationText = document.getElementById('formation-text');
    if (formationText) formationText.textContent = cvData.formation;
    
    const keySkillsList = document.getElementById('key-skills');
    if (keySkillsList) {
        keySkillsList.innerHTML = '';
        cvData.keySkills.forEach(skill => {
            const li = document.createElement('li');
            li.textContent = skill;
            keySkillsList.appendChild(li);
        });
    }
    
    const interestsText = document.getElementById('interests-text');
    if (interestsText) interestsText.textContent = cvData.interests;
    
    // Compétences techniques
    const technicalSkillsContainer = document.getElementById('technical-skills');
    if (technicalSkillsContainer) {
        cvData.technicalSkills.forEach(skill => {
            const skillItem = document.createElement('div');
            skillItem.className = 'skill-item';
            skillItem.textContent = skill;
            technicalSkillsContainer.appendChild(skillItem);
        });
    }
    
    // Soft skills
    const softSkillsContainer = document.getElementById('soft-skills');
    if (softSkillsContainer) {
        cvData.softSkills.forEach(skill => {
            const skillItem = document.createElement('div');
            skillItem.className = 'skill-item';
            skillItem.textContent = skill;
            softSkillsContainer.appendChild(skillItem);
        });
    }
    
    // Projets
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer) {
        cvData.projects.forEach(project => {
            // Créer la carte de projet (sans images)
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            
            projectCard.innerHTML = `
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tech">
                        ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        ${project.github ? `<a href="${project.github}" target="_blank" class="project-link">💻 GitHub</a>` : ''}
                        ${project.demo ? `<a href="${project.demo}" target="_blank" class="project-link" id="sasi-demo-link">🌐 Voir l'application</a>` : ''}
                        ${!project.demo ? `<input type="text" placeholder="Ajouter le lien de l'application" class="demo-link-input" id="sasi-demo-input">
                        <button class="btn-save-link" onclick="saveDemoLink('sasi-demo-input', 'sasi-demo-link')">Enregistrer</button>` : ''}
                    </div>
                </div>
            `;
            projectsContainer.appendChild(projectCard);
            
            // Créer la galerie d'images séparée (si des images existent)
            if ((project.images && project.images.length > 0) || project.image) {
                const imagesGallery = document.createElement('div');
                imagesGallery.className = 'project-images-wrapper';
                
                let imagesHTML = '';
                if (project.images && project.images.length > 0) {
                    imagesHTML = `<div class="project-images-gallery">
                        ${project.images.map((img, index) => 
                            `<img src="${img}" alt="${project.title} - Image ${index + 1}" class="project-image ${index === 0 ? 'main-image' : 'gallery-image'}">`
                        ).join('')}
                    </div>`;
                } else if (project.image) {
                    imagesHTML = `<div class="project-images-gallery">
                        <img src="${project.image}" alt="${project.title}" class="project-image">
                    </div>`;
                }
                
                imagesGallery.innerHTML = imagesHTML;
                projectsContainer.appendChild(imagesGallery);
            }
        });
    }
    
    // Expériences
    const experiencesContainer = document.getElementById('experiences-container');
    if (experiencesContainer) {
        cvData.experiences.forEach(exp => {
            const expItem = document.createElement('div');
            expItem.className = 'experience-item';
            expItem.innerHTML = `
                <div class="experience-company">${exp.company}</div>
                <div class="experience-role">${exp.role}</div>
                <div class="experience-duration">${exp.duration}</div>
                <ul class="experience-missions">
                    ${exp.missions.map(mission => `<li>${mission}</li>`).join('')}
                </ul>
            `;
            experiencesContainer.appendChild(expItem);
        });
    }
    
    // Certifications
    const certificationsContainer = document.getElementById('certifications-container');
    if (certificationsContainer) {
        cvData.certifications.forEach(cert => {
            const certCard = document.createElement('div');
            certCard.className = 'certification-card';
            certCard.innerHTML = `
                <div class="certification-title">${cert.title}</div>
                <div class="certification-school">${cert.school}</div>
                <div class="certification-date">${cert.date}</div>
            `;
            certificationsContainer.appendChild(certCard);
        });
    }
    
    // Contact
    const contactEmail = document.getElementById('contact-email');
    if (contactEmail) {
        contactEmail.textContent = cvData.contact.email;
        contactEmail.href = `mailto:${cvData.contact.email}`;
    }
    
    const contactPhone = document.getElementById('contact-phone');
    if (contactPhone) {
        contactPhone.textContent = cvData.contact.phone;
        contactPhone.href = `tel:${cvData.contact.phone.replace(/\s/g, '')}`;
    }
    
    const contactPhone2 = document.getElementById('contact-phone2');
    if (contactPhone2) {
        contactPhone2.textContent = cvData.contact.phone2;
        contactPhone2.href = `tel:${cvData.contact.phone2.replace(/\s/g, '')}`;
    }
    
    const linkedinLink = document.getElementById('linkedin-link');
    if (linkedinLink) linkedinLink.href = cvData.contact.linkedin;
    
    const githubLink = document.getElementById('github-link');
    if (githubLink) githubLink.href = cvData.contact.github;
    
    const facebookLink = document.getElementById('facebook-link');
    if (facebookLink) facebookLink.href = cvData.contact.facebook;
    
    const instagramLink = document.getElementById('instagram-link');
    if (instagramLink) instagramLink.href = cvData.contact.instagram;
    
    const tiktokLink = document.getElementById('tiktok-link');
    if (tiktokLink) tiktokLink.href = cvData.contact.tiktok;
    
    const snapchatLink = document.getElementById('snapchat-link');
    if (snapchatLink) snapchatLink.href = cvData.contact.snapchat;
    
    const whatsappLink = document.getElementById('whatsapp-link');
    if (whatsappLink) whatsappLink.href = cvData.contact.whatsapp;
}


// Année actuelle dans le footer
function initYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Fonction pour sauvegarder le lien de l'application
function saveDemoLink(inputId, linkId) {
    const input = document.getElementById(inputId);
    const link = document.getElementById(linkId);
    
    if (input && input.value.trim() !== '') {
        const url = input.value.trim();
        // Créer le lien s'il n'existe pas
        if (!link) {
            const linkContainer = input.parentElement;
            const newLink = document.createElement('a');
            newLink.id = linkId;
            newLink.href = url;
            newLink.target = '_blank';
            newLink.className = 'project-link';
            newLink.textContent = '🌐 Voir l\'application';
            linkContainer.insertBefore(newLink, input);
        } else {
            link.href = url;
        }
        // Masquer l'input et le bouton
        input.style.display = 'none';
        const saveBtn = input.nextElementSibling;
        if (saveBtn && saveBtn.classList.contains('btn-save-link')) {
            saveBtn.style.display = 'none';
        }
        // Sauvegarder dans localStorage
        localStorage.setItem('sasi-demo-link', url);
    }
}

// Charger le lien sauvegardé au chargement
document.addEventListener('DOMContentLoaded', function() {
    const savedLink = localStorage.getItem('sasi-demo-link');
    if (savedLink) {
        setTimeout(() => {
            const input = document.getElementById('sasi-demo-input');
            const link = document.getElementById('sasi-demo-link');
            if (input && !link) {
                saveDemoLink('sasi-demo-input', 'sasi-demo-link');
                if (input) input.value = savedLink;
            } else if (link) {
                link.href = savedLink;
            }
        }, 500);
    }
});
