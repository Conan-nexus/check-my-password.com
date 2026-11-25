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
      'legal.conan': 'Conan Holding',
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
      'terms.liability': 'Conan Holding shall not be liable for any damages arising from the use of this tool.',
      'terms.changes': 'We reserve the right to modify these terms at any time.',
      'lang.en': 'English',
      'lang.fr': 'Français',
      'generated.password': 'Generated Password:',
    },
    fr: {
      'site.title': 'Testeur de Mot de Passe — Vérifiez la Sécurité de Votre Mot de Passe en Ligne',
      'site.description': 'Testeur de force de mot de passe gratuit en ligne. Vérifiez la sécurité de votre mot de passe, estimez le temps de craquage et générez des mots de passe forts instantanément.',
      'nav.home': 'Accueil',
      'nav.privacy': 'Politique de Confidentialité',
      'nav.terms': 'Conditions d\'Utilisation',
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
      'legal.conan': 'Conan Holding',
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
      'terms.liability': 'Conan Holding ne saurait être tenu responsable des dommages résultant de l\'utilisation de cet outil.',
      'terms.changes': 'Nous nous réservons le droit de modifier ces conditions à tout moment.',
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