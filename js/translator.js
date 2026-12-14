/**
 * translator.js - Bilingual FR/EN translation engine
 * Password Strength Checker — check-my-password.com
 */

const i18n = {
  currentLang: 'en',
  listeners: [],

  translations: {
    en: {
      'site.title': 'Password Strength Checker — Test Your Password Security Online',
      'site.description': 'Free online password strength checker. Test how secure your password is, check crack time, and generate strong passwords instantly.',
      'nav.home': 'Home',
      'nav.guide': 'Guide',
      'nav.blog': 'Blog',
      'nav.privacy': 'Privacy Policy',
      'nav.terms': 'Terms of Service',
      'tool.title': 'Password Strength Checker',
      'tool.subtitle': 'Test how secure your password is in real-time',
      'input.placeholder': 'Type your password here...',
      'check.button': 'Check Password',
      'generate.button': 'Generate Strong Password',
      'copy.button': 'Copy to Clipboard',
      'copied': 'Copied!',
      'strength.weak': 'Weak',
      'strength.fair': 'Fair',
      'strength.strong': 'Strong',
      'strength.very-strong': 'Very Strong',
      'criteria.title': 'Password Criteria',
      'criteria.length': '8+ characters',
      'criteria.uppercase': 'Uppercase letters',
      'criteria.lowercase': 'Lowercase letters',
      'criteria.numbers': 'Numbers',
      'criteria.special': 'Special characters',
      'criteria.common': 'Not a common password',
      'crack.time': 'Estimated crack time:',
      'score.label': 'Score',
      'score.out': 'out of',
      'footer.crosslinks': 'Also check out:',
      'footer.rights': 'All rights reserved.',
      'legal.conan': '',
      'legal.siren': 'SIREN 978316909',
      'legal.parempuyre': 'Parempuyre, France',
      'legal.contact': 'Contact:',
      'privacy.title': 'Privacy Policy',
      'privacy.last': 'Last updated: January 2026',
      'privacy.content': 'This website does not store any passwords you enter. All password analysis is performed locally in your browser. No data is transmitted to any server. We use Google AdSense to display advertisements, which may use cookies to serve relevant ads. You can learn more about Google\'s privacy practices at their Privacy & Terms site.',
      'privacy.cookies': 'Cookies: This site uses cookies from Google AdSense for ad personalization. You can manage your cookie preferences through your browser settings.',
      'privacy.contact': 'For any questions regarding privacy, contact us at contact@conan-nexus.com.',
      'terms.title': 'Terms of Service',
      'terms.last': 'Last updated: January 2026',
      'terms.acceptance': 'By using this website, you agree to these Terms of Service.',
      'terms.use': 'This tool is provided for educational and security awareness purposes only. The password strength analysis is an estimation and should not be considered a guarantee of actual security.',
      'terms.disclaimer': 'The password checker runs entirely in your browser. No passwords are sent, stored, or logged. However, you should never enter passwords you actively use into any website, including this one. Use the tool with test or generated passwords only.',
      'terms.adsense': 'This website uses Google AdSense. Google uses cookies to serve ads based on users\' visits to this and other websites.',
      'terms.liability': 'The site shall not be liable for any damages arising from the use of this tool.',
      'terms.changes': 'We reserve the right to modify these terms at any time.',
      'howto.title': 'How to Check Your Password Strength',
      'howto.desc': 'Follow these steps to test and improve your password security.',
      'howto.step1': 'Type or paste your password into the input field. Your password stays on your device and is never sent anywhere.',
      'howto.step2': 'Click "Check Password" to see your strength score (0–100) and estimated crack time.',
      'howto.step3': 'Review the criteria checklist — uppercase, lowercase, numbers, special characters, length, and common-password detection.',
      'howto.step4': 'If your password is weak, click "Generate Strong Password" to create a secure random alternative.',
      'howto.step5': 'Copy your strong password and use it for your account — the generator creates passwords with high entropy and special characters.',
      'howto.guide_link': '📖 Full guide:',
      'faq.title': 'Frequently Asked Questions',
      'faq.q1': 'Is my password stored or sent over the internet?',
      'faq.a1': 'No. All password checking happens locally in your browser. Your password is never stored, sent, or transmitted anywhere. There are no server-side logs — your privacy is fully protected.',
      'faq.q2': 'What makes a password strong?',
      'faq.a2': 'A strong password has at least 12 characters, mixes uppercase and lowercase letters, includes numbers and special symbols, and is not found in common password lists. Higher length and complexity mean exponentially longer crack times.',
      'faq.q3': 'How is the crack time estimated?',
      'faq.a3': 'The crack time is estimated based on your password\'s entropy (bits of randomness) and assumes an attacker can try billions of guesses per second using GPU-powered brute-force or dictionary attacks. It is a conservative estimate for educational purposes.',
      'faq.q4': 'Is the password generator truly random?',
      'faq.a4': 'Yes, the generator uses cryptographically secure random number generation available in your browser. It creates passwords with high entropy, mixing letters, digits, and special characters for maximum security.',
      'faq.q5': 'What criteria are checked for password strength?',
      'faq.a5': 'The checker evaluates six criteria: minimum 8 characters, presence of uppercase letters, lowercase letters, numbers, special characters, and absence from common password databases (breach data). Each met criterion increases your security score.',
      'footer.cross-title': 'Tools:',
      'footer.legal': 'Legal Information',
      'lang.en': 'English',
      'lang.fr': 'Français',
      'generated.password': 'Generated Password:',
    },
    fr: {
      'site.title': 'Testeur de Mot de Passe — Vérifiez la Sécurité de Votre Mot de Passe en Ligne',
      'site.description': 'Testeur de force de mot de passe gratuit en ligne. Vérifiez la sécurité de votre mot de passe, estimez le temps de craquage et générez des mots de passe forts instantanément.',
      'nav.home': 'Accueil',
            'nav.guide': 'Guide',
            'nav.blog': 'Blog',
            'nav.privacy': 'Politique de Confidentialité',
            'nav.terms': "Conditions d'Utilisation",
      'tool.title': 'Testeur de Force de Mot de Passe',
      'tool.subtitle': 'Testez la sécurité de votre mot de passe en temps réel',
      'input.placeholder': 'Tapez votre mot de passe ici...',
      'check.button': 'Vérifier le Mot de Passe',
      'generate.button': 'Générer un Mot de Passe Fort',
      'copy.button': 'Copier dans le Presse-papiers',
      'copied': 'Copié !',
      'strength.weak': 'Faible',
      'strength.fair': 'Moyen',
      'strength.strong': 'Fort',
      'strength.very-strong': 'Très Fort',
      'criteria.title': 'Critères du Mot de Passe',
      'criteria.length': '8+ caractères',
      'criteria.uppercase': 'Lettres majuscules',
      'criteria.lowercase': 'Lettres minuscules',
      'criteria.numbers': 'Chiffres',
      'criteria.special': 'Caractères spéciaux',
      'criteria.common': 'Pas un mot de passe courant',
      'crack.time': 'Temps de craquage estimé :',
      'score.label': 'Score',
      'score.out': 'sur',
      'footer.crosslinks': 'À voir aussi :',
      'footer.rights': 'Tous droits réservés.',
      'legal.conan': '',
      'legal.siren': 'SIREN 978316909',
      'legal.parempuyre': 'Parempuyre, France',
      'legal.contact': 'Contact :',
      'privacy.title': 'Politique de Confidentialité',
      'privacy.last': 'Dernière mise à jour : janvier 2026',
      'privacy.content': 'Ce site web ne stocke aucun mot de passe que vous entrez. Toute analyse de mot de passe est effectuée localement dans votre navigateur. Aucune donnée n\'est transmise à un serveur. Nous utilisons Google AdSense pour afficher des publicités, qui peut utiliser des cookies pour diffuser des annonces pertinentes. Vous pouvez en savoir plus sur les pratiques de confidentialité de Google sur leur site Privacy & Terms.',
      'privacy.cookies': 'Cookies : Ce site utilise des cookies de Google AdSense pour la personnalisation des annonces. Vous pouvez gérer vos préférences en matière de cookies via les paramètres de votre navigateur.',
      'privacy.contact': 'Pour toute question concernant la confidentialité, contactez-nous à contact@conan-nexus.com.',
      'terms.title': 'Conditions d\'Utilisation',
      'terms.last': 'Dernière mise à jour : janvier 2026',
      'terms.acceptance': 'En utilisant ce site web, vous acceptez ces Conditions d\'Utilisation.',
      'terms.use': 'Cet outil est fourni à des fins éducatives et de sensibilisation à la sécurité uniquement. L\'analyse de la force du mot de passe est une estimation et ne doit pas être considérée comme une garantie de sécurité réelle.',
      'terms.disclaimer': 'Le vérificateur de mot de passe fonctionne entièrement dans votre navigateur. Aucun mot de passe n\'est envoyé, stocké ou enregistré. Cependant, vous ne devez jamais entrer des mots de passe que vous utilisez activement sur un site web, y compris celui-ci. Utilisez l\'outil uniquement avec des mots de passe de test ou générés.',
      'terms.adsense': 'Ce site utilise Google AdSense. Google utilise des cookies pour diffuser des publicités en fonction des visites des utilisateurs sur ce site et d\'autres sites.',
      'terms.liability': 'Le site ne saurait être tenu responsable des dommages résultant de l\'utilisation de cet outil.',
      'terms.changes': 'Nous nous réservons le droit de modifier ces conditions à tout moment.',
      'howto.title': 'Comment Vérifier la Force de Votre Mot de Passe',
      'howto.desc': 'Suivez ces étapes pour tester et améliorer la sécurité de votre mot de passe.',
      'howto.step1': 'Tapez ou collez votre mot de passe dans le champ de saisie. Votre mot de passe reste sur votre appareil et n\'est jamais envoyé nulle part.',
      'howto.step2': 'Cliquez sur "Vérifier le Mot de Passe" pour voir votre score de force (0–100) et le temps de craquage estimé.',
      'howto.step3': 'Consultez la liste des critères — majuscules, minuscules, chiffres, caractères spéciaux, longueur et détection des mots de passe courants.',
      'howto.step4': 'Si votre mot de passe est faible, cliquez sur "Générer un Mot de Passe Fort" pour créer une alternative aléatoire sécurisée.',
      'howto.step5': 'Copiez votre mot de passe fort et utilisez-le pour votre compte — le générateur crée des mots de passe à haute entropie avec caractères spéciaux.',
      'howto.guide_link': '📖 Guide complet :',
      'faq.title': 'Foire Aux Questions',
      'faq.q1': 'Mon mot de passe est-il stocké ou envoyé sur internet ?',
      'faq.a1': 'Non. Toute la vérification du mot de passe se fait localement dans votre navigateur. Votre mot de passe n\'est jamais stocké, envoyé ou transmis où que ce soit. Il n\'y a pas de journaux côté serveur — votre vie privée est totalement protégée.',
      'faq.q2': 'Qu\'est-ce qui rend un mot de passe fort ?',
      'faq.a2': 'Un mot de passe fort contient au moins 12 caractères, mélange majuscules et minuscules, inclut des chiffres et des symboles spéciaux, et ne figure pas dans les listes de mots de passe courants. Une longueur et une complexité plus élevées signifient des temps de craquage exponentiellement plus longs.',
      'faq.q3': 'Comment le temps de craquage est-il estimé ?',
      'faq.a3': 'Le temps de craquage est estimé en fonction de l\'entropie de votre mot de passe (bits d\'aléatoire) et suppose qu\'un attaquant peut essayer des milliards de suppositions par seconde en utilisant des attaques par force brute ou dictionnaire via GPU. Il s\'agit d\'une estimation prudente à des fins éducatives.',
      'faq.q4': 'Le générateur de mot de passe est-il vraiment aléatoire ?',
      'faq.a4': 'Oui, le générateur utilise une génération de nombres aléatoires cryptographiquement sécurisée disponible dans votre navigateur. Il crée des mots de passe à haute entropie, mélangeant lettres, chiffres et caractères spéciaux pour une sécurité maximale.',
      'faq.q5': 'Quels critères sont vérifiés pour la force du mot de passe ?',
      'faq.a5': 'Le vérificateur évalue six critères : minimum 8 caractères, présence de lettres majuscules, lettres minuscules, chiffres, caractères spéciaux, et absence des bases de données de mots de passe courants (données de fuite). Chaque critère respecté augmente votre score de sécurité.',
      'footer.cross-title': 'Outils :',
      'footer.legal': 'Informations Légales',
      'lang.en': 'English',
      'lang.fr': 'Français',
      'generated.password': 'Mot de passe généré :',
    }
  },

  init() {
    const saved = localStorage.getItem('password-check-lang');
    if (saved && this.translations[saved]) {
      this.currentLang = saved;
    } else {
      const browserLang = navigator.language || navigator.userLanguage || '';
      this.currentLang = browserLang.startsWith('fr') ? 'fr' : 'en';
    }
    this.apply();
  },

  t(key) {
    return this.translations[this.currentLang][key] || key;
  },

  setLang(lang) {
    if (this.translations[lang]) {
      this.currentLang = lang;
      localStorage.setItem('password-check-lang', lang);
      this.apply();
      this.listeners.forEach(fn => fn(lang));
    }
  },

  apply() {
    const lang = this.currentLang;
    document.documentElement.lang = lang === 'fr' ? 'fr' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.placeholder = this.t(key);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      el.title = this.t(key);
    });
  },

  onChange(fn) {
    this.listeners.push(fn);
  }
};

document.addEventListener('DOMContentLoaded', () => i18n.init());