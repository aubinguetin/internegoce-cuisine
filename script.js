// ========================================
// GESTION DU FORMULAIRE
// ========================================

let iti; // Global variable for intl-tel-input instance

// Initialize phone input after everything loads
function initPhoneInput() {
    const phoneInput = document.querySelector("#phone");
    
    console.log('initPhoneInput called');
    console.log('Phone input element:', phoneInput);
    console.log('intlTelInput available:', typeof window.intlTelInput);
    
    if (window.intlTelInput && phoneInput) {
        console.log('Initializing intl-tel-input...');
        iti = window.intlTelInput(phoneInput, {
            initialCountry: "bf", // Burkina Faso
            preferredCountries: ["bf", "ci", "sn", "ml"], // West African countries
            utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@19.5.6/build/js/utils.js",
            separateDialCode: true,
            autoPlaceholder: "aggressive",
            formatOnDisplay: true,
            nationalMode: false,
            i18n: {
                // French translations for country names
                af: "Afghanistan",
                al: "Albanie",
                dz: "Algérie",
                as: "Samoa américaines",
                ad: "Andorre",
                ao: "Angola",
                ai: "Anguilla",
                ag: "Antigua-et-Barbuda",
                ar: "Argentine",
                am: "Arménie",
                aw: "Aruba",
                au: "Australie",
                at: "Autriche",
                az: "Azerbaïdjan",
                bs: "Bahamas",
                bh: "Bahreïn",
                bd: "Bangladesh",
                bb: "Barbade",
                by: "Biélorussie",
                be: "Belgique",
                bz: "Belize",
                bj: "Bénin",
                bm: "Bermudes",
                bt: "Bhoutan",
                bo: "Bolivie",
                ba: "Bosnie-Herzégovine",
                bw: "Botswana",
                br: "Brésil",
                io: "Territoire britannique de l'océan Indien",
                vg: "Îles Vierges britanniques",
                bn: "Brunei",
                bg: "Bulgarie",
                bf: "Burkina Faso",
                bi: "Burundi",
                kh: "Cambodge",
                cm: "Cameroun",
                ca: "Canada",
                cv: "Cap-Vert",
                bq: "Pays-Bas caribéens",
                ky: "Îles Caïmans",
                cf: "République centrafricaine",
                td: "Tchad",
                cl: "Chili",
                cn: "Chine",
                co: "Colombie",
                km: "Comores",
                cd: "Congo (RDC)",
                cg: "Congo (République)",
                ck: "Îles Cook",
                cr: "Costa Rica",
                ci: "Côte d'Ivoire",
                hr: "Croatie",
                cu: "Cuba",
                cw: "Curaçao",
                cy: "Chypre",
                cz: "Tchéquie",
                dk: "Danemark",
                dj: "Djibouti",
                dm: "Dominique",
                do: "République dominicaine",
                ec: "Équateur",
                eg: "Égypte",
                sv: "Salvador",
                gq: "Guinée équatoriale",
                er: "Érythrée",
                ee: "Estonie",
                et: "Éthiopie",
                fk: "Îles Malouines",
                fo: "Îles Féroé",
                fj: "Fidji",
                fi: "Finlande",
                fr: "France",
                gf: "Guyane française",
                pf: "Polynésie française",
                ga: "Gabon",
                gm: "Gambie",
                ge: "Géorgie",
                de: "Allemagne",
                gh: "Ghana",
                gi: "Gibraltar",
                gr: "Grèce",
                gl: "Groenland",
                gd: "Grenade",
                gp: "Guadeloupe",
                gu: "Guam",
                gt: "Guatemala",
                gn: "Guinée",
                gw: "Guinée-Bissau",
                gy: "Guyana",
                ht: "Haïti",
                hn: "Honduras",
                hk: "Hong Kong",
                hu: "Hongrie",
                is: "Islande",
                in: "Inde",
                id: "Indonésie",
                ir: "Iran",
                iq: "Irak",
                ie: "Irlande",
                il: "Israël",
                it: "Italie",
                jm: "Jamaïque",
                jp: "Japon",
                jo: "Jordanie",
                kz: "Kazakhstan",
                ke: "Kenya",
                ki: "Kiribati",
                xk: "Kosovo",
                kw: "Koweït",
                kg: "Kirghizistan",
                la: "Laos",
                lv: "Lettonie",
                lb: "Liban",
                ls: "Lesotho",
                lr: "Liberia",
                ly: "Libye",
                li: "Liechtenstein",
                lt: "Lituanie",
                lu: "Luxembourg",
                mo: "Macao",
                mk: "Macédoine du Nord",
                mg: "Madagascar",
                mw: "Malawi",
                my: "Malaisie",
                mv: "Maldives",
                ml: "Mali",
                mt: "Malte",
                mh: "Îles Marshall",
                mq: "Martinique",
                mr: "Mauritanie",
                mu: "Maurice",
                mx: "Mexique",
                fm: "Micronésie",
                md: "Moldavie",
                mc: "Monaco",
                mn: "Mongolie",
                me: "Monténégro",
                ms: "Montserrat",
                ma: "Maroc",
                mz: "Mozambique",
                mm: "Myanmar",
                na: "Namibie",
                nr: "Nauru",
                np: "Népal",
                nl: "Pays-Bas",
                nc: "Nouvelle-Calédonie",
                nz: "Nouvelle-Zélande",
                ni: "Nicaragua",
                ne: "Niger",
                ng: "Nigeria",
                nu: "Niue",
                nf: "Île Norfolk",
                kp: "Corée du Nord",
                mp: "Îles Mariannes du Nord",
                no: "Norvège",
                om: "Oman",
                pk: "Pakistan",
                pw: "Palaos",
                ps: "Palestine",
                pa: "Panama",
                pg: "Papouasie-Nouvelle-Guinée",
                py: "Paraguay",
                pe: "Pérou",
                ph: "Philippines",
                pl: "Pologne",
                pt: "Portugal",
                pr: "Porto Rico",
                qa: "Qatar",
                re: "La Réunion",
                ro: "Roumanie",
                ru: "Russie",
                rw: "Rwanda",
                bl: "Saint-Barthélemy",
                sh: "Sainte-Hélène",
                kn: "Saint-Kitts-et-Nevis",
                lc: "Sainte-Lucie",
                mf: "Saint-Martin",
                pm: "Saint-Pierre-et-Miquelon",
                vc: "Saint-Vincent-et-les-Grenadines",
                ws: "Samoa",
                sm: "Saint-Marin",
                st: "Sao Tomé-et-Principe",
                sa: "Arabie saoudite",
                sn: "Sénégal",
                rs: "Serbie",
                sc: "Seychelles",
                sl: "Sierra Leone",
                sg: "Singapour",
                sx: "Saint-Martin",
                sk: "Slovaquie",
                si: "Slovénie",
                sb: "Îles Salomon",
                so: "Somalie",
                za: "Afrique du Sud",
                kr: "Corée du Sud",
                ss: "Soudan du Sud",
                es: "Espagne",
                lk: "Sri Lanka",
                sd: "Soudan",
                sr: "Suriname",
                sz: "Eswatini",
                se: "Suède",
                ch: "Suisse",
                sy: "Syrie",
                tw: "Taïwan",
                tj: "Tadjikistan",
                tz: "Tanzanie",
                th: "Thaïlande",
                tl: "Timor oriental",
                tg: "Togo",
                tk: "Tokelau",
                to: "Tonga",
                tt: "Trinité-et-Tobago",
                tn: "Tunisie",
                tr: "Turquie",
                tm: "Turkménistan",
                tc: "Îles Turques-et-Caïques",
                tv: "Tuvalu",
                vi: "Îles Vierges américaines",
                ug: "Ouganda",
                ua: "Ukraine",
                ae: "Émirats arabes unis",
                gb: "Royaume-Uni",
                us: "États-Unis",
                uy: "Uruguay",
                uz: "Ouzbékistan",
                vu: "Vanuatu",
                va: "Vatican",
                ve: "Venezuela",
                vn: "Vietnam",
                wf: "Wallis-et-Futuna",
                ye: "Yémen",
                zm: "Zambie",
                zw: "Zimbabwe"
            }
        });
        console.log('intl-tel-input initialized successfully!', iti);
    } else {
        console.error('Could not initialize intl-tel-input. intlTelInput:', typeof window.intlTelInput, 'phoneInput:', phoneInput);
    }
}

// Wait for DOM and intl-tel-input library to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const quoteForm = document.getElementById('quoteForm');
    const successMessage = document.getElementById('successMessage');
    const phoneNumber = '22665502626'; // Remplacez par votre numéro

    // Initialize phone input
    setTimeout(initPhoneInput, 100); // Small delay to ensure library is loaded

    // Toggle decoration suboptions visibility
    const decorationCheckbox = document.getElementById('decoration');
    const decorationSuboptions = document.getElementById('decoration-suboptions');

    if (decorationCheckbox && decorationSuboptions) {
        decorationCheckbox.addEventListener('change', function() {
            decorationSuboptions.style.display = this.checked ? 'block' : 'none';
        });
    }

    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
        
        // Désactiver le bouton pendant l'envoi
        const submitBtn = quoteForm.querySelector('.btn-submit');
        const btnText = submitBtn.querySelector('.btn-submit-text');
        const btnLoader = submitBtn.querySelector('.btn-submit-loader');
        
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline';
        
        // Récupérer les données du formulaire
        const formData = new FormData(quoteForm);
        
        // Récupérer les services cochés
        const services = [];
        formData.getAll('services').forEach(service => {
            if (service === 'traiteur') {
                services.push('🍽️ Traiteur');
            }
            if (service === 'decoration') {
                const decorationPeople = formData.get('decoration-people');
                if (decorationPeople) {
                    services.push(`🎨 Décoration (${decorationPeople} personnes)`);
                } else {
                    services.push('🎨 Décoration');
                }
            }
        });
        
        // Vérifier qu'au moins un service est sélectionné
        if (services.length === 0) {
            alert('Veuillez sélectionner au moins un service');
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoader.style.display = 'none';
            return;
        }
        
        // Construire le message WhatsApp
        let message = `🎉 *NOUVELLE DEMANDE DE DEVIS*\n\n`;
        message += `👤 *Contact :*\n`;
        message += `Nom : ${formData.get('name')}\n`;
        message += `Téléphone : ${iti ? iti.getNumber() : formData.get('phone')}\n`;
        if (formData.get('email')) {
            message += `Email : ${formData.get('email')}\n`;
        }
        message += `\n📅 *Événement :*\n`;
        message += `Type : ${formData.get('eventType')}\n`;
        message += `Date : ${formData.get('eventDate')}\n`;
        message += `Invités : ${formData.get('guests')}\n`;
        if (formData.get('location')) {
            message += `Lieu : ${formData.get('location')}\n`;
        }
        message += `\n✨ *Services souhaités :*\n`;
        message += services.join('\n') + '\n';
        message += `\n💬 *Détails :*\n${formData.get('details')}\n`;
        if (formData.get('budget')) {
            message += `\n💰 *Budget :* ${formData.get('budget')}\n`;
        }
        
        // Encoder le message pour WhatsApp
        const encodedMessage = encodeURIComponent(message);
        
        // Ouvrir WhatsApp directement
        window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
        
        // Afficher le message de succès et réinitialiser
        setTimeout(() => {
            // Cacher le formulaire et afficher le message de succès
            quoteForm.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Réinitialiser le bouton
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoader.style.display = 'none';
            
            // Scroll vers le haut
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 500);
    });
}

}); // Close DOMContentLoaded

// ========================================
// NAVIGATION SMOOTH SCROLL
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// BOUTON RETOUR EN HAUT
// ========================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// HEADER AVEC EFFET DE SCROLL
// ========================================
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ========================================
// ANIMATION AU SCROLL (INTERSECTION OBSERVER)
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Éléments à animer
const animatedElements = document.querySelectorAll('.info-card, .form-section-group');

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========================================
// GESTION DES NUMÉROS DE TÉLÉPHONE
// ========================================
// Les numéros sont déjà définis en haut du fichier

// ========================================
// VALIDATION DU FORMULAIRE EN TEMPS RÉEL
// ========================================
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        // Permettre seulement les chiffres, +, espaces et tirets
        this.value = this.value.replace(/[^\d\+\s\-]/g, '');
    });
}

const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', function(e) {
        const email = this.value;
        if (email && !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
            this.style.borderColor = '#dc2626';
        } else {
            this.style.borderColor = '';
        }
    });
}

// Définir la date minimum (aujourd'hui)
const eventDateInput = document.getElementById('eventDate');
if (eventDateInput) {
    const today = new Date().toISOString().split('T')[0];
    eventDateInput.setAttribute('min', today);
}

// ========================================
// ANIMATIONS AU SCROLL (SIMPLIFIED)
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('INTER-NÉGOCES Website Loaded Successfully! 🎉');
    
    // Afficher un message dans la console pour les développeurs
    console.log('%cINTER-NÉGOCES', 'color: #2d4a7c; font-size: 24px; font-weight: bold;');
    console.log('%cService Traiteur - Location de Salle - Décoration', 'color: #6c757d; font-size: 14px;');
});

// ========================================
// GESTION DES ERREURS
// ========================================
window.addEventListener('error', (e) => {
    console.error('Une erreur est survenue:', e.error);
});

// ========================================
// PERFORMANCE MONITORING
// ========================================
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page chargée en ${pageLoadTime}ms`);
        }, 0);
    });
}
