    // Initialiser EmailJS avec votre clé publique
// Initialiser EmailJS avec votre clé publique
(function() {
    emailjs.init("VaNp07C0jrERIsNex");
})();

// Gestion du formulaire de contact
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupérer les données du formulaire et formater pour le modèle
        const now = new Date();
        const templateParams = {
            projectType: document.getElementById('projectType').value,
            nom: document.getElementById('name').value,
            heure: now.toLocaleTimeString(),
            email: document.getElementById('email').value,
            téléphone: document.getElementById('phone').value,
            message: document.getElementById('message').value,
            date: now.toLocaleDateString()
        };
        
        // Afficher un message de chargement
        formMessage.classList.remove('hidden', 'bg-red-100', 'text-red-700', 'bg-green-100', 'text-green-700');
        formMessage.classList.add('bg-blue-100', 'text-blue-700', 'dark:bg-blue-900', 'dark:text-blue-300');
        formMessage.innerHTML = '<p><i class="fas fa-spinner fa-spin mr-2"></i> Envoi du message en cours...</p>';
        
        // Envoyer l'email via EmailJS
        emailjs.send('service_kmwfkca', 'template_e9jdem9', templateParams)
            .then(function(response) {
                console.log('SUCCESS!', response.status, response.text);
                formMessage.classList.remove('bg-blue-100', 'text-blue-700', 'dark:bg-blue-900', 'dark:text-blue-300');
                formMessage.classList.add('bg-green-100', 'text-green-700', 'dark:bg-green-900', 'dark:text-green-300');
                formMessage.innerHTML = '<p><i class="fas fa-check-circle mr-2"></i> Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.</p>';
                
                // Réinitialiser le formulaire
                contactForm.reset();
                
                // Masquer le message après 5 secondes
                setTimeout(() => {
                    formMessage.classList.add('hidden');
                }, 5000);
            }, function(error) {
                console.log('FAILED...', error);
                formMessage.classList.remove('bg-blue-100', 'text-blue-700', 'dark:bg-blue-900', 'dark:text-blue-300');
                formMessage.classList.add('bg-red-100', 'text-red-700', 'dark:bg-red-900', 'dark:text-red-300');
                formMessage.innerHTML = '<p><i class="fas fa-exclamation-circle mr-2"></i> Une erreur s\'est produite. Veuillez réessayer ou me contacter directement par téléphone.</p>';
            });
    });
}



//////************************* */
//** */ 
//** */
//////************************ */
        // Gestion du thème sombre/clair
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = document.getElementById('themeIcon');
        const htmlElement = document.documentElement;
        
        // Vérifier le thème sauvegardé ou la préférence système
        const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        
        if (savedTheme === 'dark') {
            htmlElement.classList.add('dark');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            htmlElement.classList.remove('dark');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
        
        // Basculer le thème
        themeToggle.addEventListener('click', () => {
            htmlElement.classList.toggle('dark');
            
            if (htmlElement.classList.contains('dark')) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
                localStorage.setItem('theme', 'dark');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
                localStorage.setItem('theme', 'light');
            }
        });
        
        // Menu mobile
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Fermer le menu mobile en cliquant sur un lien
        document.querySelectorAll('#mobileMenu a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            });
        });
        
        // Fermer le menu mobile en cliquant en dehors
        document.addEventListener('click', (event) => {
            const isClickInsideMenu = mobileMenu.contains(event.target);
            const isClickOnMenuButton = mobileMenuBtn.contains(event.target);
            
            if (!isClickInsideMenu && !isClickOnMenuButton && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            }
        });
        
        // Animation au défilement
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in-up');
                }
            });
        }, observerOptions);
        
        // Observer les éléments à animer
        document.querySelectorAll('.card-hover').forEach((el) => observer.observe(el));
        
        // Gestion du formulaire de contact
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Récupérer les données du formulaire
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    projectType: document.getElementById('projectType').value,
                    message: document.getElementById('message').value,
                    date: new Date().toLocaleString()
                };
                
                // Afficher un message de chargement
                formMessage.classList.remove('hidden', 'bg-red-100', 'text-red-700', 'bg-green-100', 'text-green-700');
                formMessage.classList.add('bg-blue-100', 'text-blue-700', 'dark:bg-blue-900', 'dark:text-blue-300');
                formMessage.innerHTML = '<p><i class="fas fa-spinner fa-spin mr-2"></i> Envoi du message en cours...</p>';
                
                // Envoyer l'email via EmailJS (remplacez par vos IDs)
                emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
                    .then(function(response) {
                        console.log('SUCCESS!', response.status, response.text);
                        formMessage.classList.remove('bg-blue-100', 'text-blue-700', 'dark:bg-blue-900', 'dark:text-blue-300');
                        formMessage.classList.add('bg-green-100', 'text-green-700', 'dark:bg-green-900', 'dark:text-green-300');
                        formMessage.innerHTML = '<p><i class="fas fa-check-circle mr-2"></i> Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.</p>';
                        
                        // Réinitialiser le formulaire
                        contactForm.reset();
                        
                        // Masquer le message après 5 secondes
                        setTimeout(() => {
                            formMessage.classList.add('hidden');
                        }, 5000);
                    }, function(error) {
                        console.log('FAILED...', error);
                        formMessage.classList.remove('bg-blue-100', 'text-blue-700', 'dark:bg-blue-900', 'dark:text-blue-300');
                        formMessage.classList.add('bg-red-100', 'text-red-700', 'dark:bg-red-900', 'dark:text-red-300');
                        formMessage.innerHTML = '<p><i class="fas fa-exclamation-circle mr-2"></i> Une erreur s\'est produite. Veuillez réessayer ou me contacter directement par téléphone.</p>';
                    });
            });
        }
        
        // Lancer un appel téléphonique avec confirmation
        document.querySelectorAll('a[href^="tel:"]').forEach(link => {
            link.addEventListener('click', function(e) {
                const phoneNumber = this.getAttribute('href').replace('tel:', '');
                if (confirm(`Voulez-vous appeler le ${phoneNumber} ?`)) {
                    window.location.href = this.getAttribute('href');
                } else {
                    e.preventDefault();
                }
            });
        });
        
        // Smooth scroll pour les ancres
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Header qui change d'apparence au scroll
        window.addEventListener('scroll', function() {
            const header = document.querySelector('nav');
            if (window.scrollY > 100) {
                header.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
            } else {
                header.style.backgroundColor = '';
            }
        });
        
        // Initialiser la couleur du header
        const header = document.querySelector('nav');
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
        }