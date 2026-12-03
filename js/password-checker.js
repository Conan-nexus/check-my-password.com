/**
 * password-checker.js - Password strength checker engine
 * Password Strength Checker — check-my-password.com
 * All analysis runs locally in the browser. No data is transmitted.
 */

(function () {
  'use strict';

  // ─── Top 100 most common passwords ──────────────────────────────────────
  const COMMON_PASSWORDS = new Set([
    '123456', 'password', '12345678', '123456789', '12345', '1234567890',
    '1234567', 'qwerty', '123123', '111111', 'abc123', 'iloveyou',
    '1234', '1q2w3e4r', 'qwerty123', 'monkey', 'dragon', 'master',
    '123321', 'passw0rd', 'letmein', 'trustno1', 'football', 'baseball',
    'welcome', 'shadow', 'sunshine', 'princess', 'admin', 'password1',
    '12345678910', '654321', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm',
    'qazwsx', 'p@ssword', 'passwd', 'password123', 'qwerty12345',
    '1qaz2wsx', 'qwerty1', 'passwor', 'password12', 'admin123',
    'password!', 'welcome1', 'batman', 'superman', 'starwars',
    'fuckyou', 'fuckme', 'fuck', 'love', 'fuckoff', 'booboo',
    'boobs', 'bitch', 'sex', 'sexy', 'hotdog', 'jordan',
    'thomas', 'andrew', 'joshua', 'matthew', 'daniel', 'william',
    'joseph', 'michelle', 'ashley', 'jessica', 'amanda', 'jennifer',
    'brittany', 'samantha', 'stephanie', 'nicole', 'heather', 'elizabeth',
    'lauren', 'tiffany', 'kimberly', 'christina', 'megan', 'sarah',
    'hannah', 'katherine', 'rachel', 'alexis', 'victoria', 'crystal',
    'summer', 'winter', 'spring', 'autumn', 'harley', 'mustang',
    'corvette', 'camaro', 'ferrari', 'porsche', 'yamaha', 'honda',
    'nintendo', 'xbox', 'playstation', 'pepper', 'ginger', 'thunder',
    'lightning', 'rainbow', 'butterfly', 'dolphin', 'eagle', 'tiger',
    'dallas', 'cowboys', 'yankees', 'redsox', 'lakers', 'broncos',
    'chiefs', 'packers', 'patriots', '49ers', 'giants', 'eagles',
    'college', 'school', 'university', 'graduate', 'doctor', 'nurse',
    'lawyer', 'teacher', 'student', 'charlie', 'buddy', 'jack',
    'max', 'cooper', 'bailey', 'harley1', 'buster', 'rocky',
    'buster1', 'max123', 'charlie1', 'buddy1', 'jack1', 'cooper1',
    'bailey1', 'rocky1', 'shadow1', 'princess1', 'sunshine1', 'dragon1',
    'master1', 'monkey1', 'football1', 'baseball1', 'welcome1', 'admin1',
    'passw0rd1', 'letmein1', 'trustno1', 'abc1234', '123abc', 'pass1',
    'pass123', '123qwe', 'qwe123', 'asd123', '123asd', 'zxc123',
    '123zxc', '1q2w3e', 'qweasd', 'asdzxc', 'zxcasd', 'pass1234',
    '1234pass', 'pass321', '321pass', 'p@$$word', 'p@ssw0rd', 'P@ssw0rd'
  ]);

  // ─── DOM References (set after DOM ready) ──────────────────────────────
  let dom = {};

  function initDOM() {
    dom = {
      passwordInput: document.getElementById('password-input'),
      strengthBar: document.getElementById('strength-bar'),
      strengthText: document.getElementById('strength-text'),
      scoreDisplay: document.getElementById('score-display'),
      crackTime: document.getElementById('crack-time'),
      criteriaLength: document.getElementById('criteria-length'),
      criteriaUpper: document.getElementById('criteria-upper'),
      criteriaLower: document.getElementById('criteria-lower'),
      criteriaNumber: document.getElementById('criteria-number'),
      criteriaSpecial: document.getElementById('criteria-special'),
      criteriaCommon: document.getElementById('criteria-common'),
      checkBtn: document.getElementById('check-btn'),
      generateBtn: document.getElementById('generate-btn'),
      copyBtn: document.getElementById('copy-btn'),
      generatedDisplay: document.getElementById('generated-display'),
      generatedPassword: document.getElementById('generated-password'),
      resultsPanel: document.getElementById('results-panel')
    };
  }

  // ─── Core Checker ──────────────────────────────────────────────────────
  function checkPassword(password) {
    const checks = {
      length: password.length >= 8,
      upper: /[A-Z]/.test(password),
      lower: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[^A-Za-z0-9]/.test(password),
      common: password.length >= 10 && !COMMON_PASSWORDS.has(password.toLowerCase().trim())
    };

    // Score: 20 pts for each criterion met (except common which is +10, but length can be partial)
    let score = 0;
    if (checks.length) score += password.length >= 12 ? 20 : 15;
    if (checks.upper) score += 15;
    if (checks.lower) score += 15;
    if (checks.number) score += 15;
    if (checks.special) score += 20;
    if (checks.common) score += 20;
    // cap at 100
    score = Math.min(100, score);

    // Strength level
    let level;
    if (score < 25) level = 'weak';
    else if (score < 50) level = 'fair';
    else if (score < 75) level = 'strong';
    else level = 'very-strong';

    // Crack time estimate
    let crackTimeText = crackTimeEstimate(password, checks);

    return { score, level, checks, crackTimeText };
  }

  function crackTimeEstimate(password, checks) {
    let pool = 0;
    if (checks.lower) pool += 26;
    if (checks.upper) pool += 26;
    if (checks.number) pool += 10;
    if (checks.special) pool += 32;

    if (pool === 0 || password.length === 0) return '—';

    const entropy = password.length * Math.log2(pool);
    // Assume 1 billion guesses/sec (modern GPU cluster)
    const guessesPerSec = 1e9;
    const seconds = Math.pow(2, entropy) / guessesPerSec;

    // Return human readable
    if (seconds < 1) return 'less than a second';
    if (seconds < 60) return Math.round(seconds) + ' seconds';
    if (seconds < 3600) return Math.round(seconds / 60) + ' minutes';
    if (seconds < 86400) return Math.round(seconds / 3600) + ' hours';
    if (seconds < 31536000) return Math.round(seconds / 86400) + ' days';
    if (seconds < 315360000) return Math.round(seconds / 31536000) + ' years';
    if (seconds < 31536000000) return Math.round(seconds / 31536000 / 100) + ' centuries';
    return 'millions of years';
  }

  // ─── UI Update ─────────────────────────────────────────────────────────
  const LEVEL_CLASSES = { weak: 'level-weak', fair: 'level-fair', strong: 'level-strong', 'very-strong': 'level-very-strong' };
  const LEVEL_COLORS = { weak: '#ef4444', fair: '#f97316', strong: '#eab308', 'very-strong': '#22c55e' };

  function updateUI(result) {
    const { score, level, checks, crackTimeText } = result;

    // Strength bar
    dom.strengthBar.style.width = score + '%';
    dom.strengthBar.style.background = `linear-gradient(90deg, ${LEVEL_COLORS[level]} 0%, ${LEVEL_COLORS[level]} 100%)`;

    // Remove all level classes then add current
    Object.values(LEVEL_CLASSES).forEach(cls => {
      dom.strengthBar.classList.remove(cls);
    });
    dom.strengthBar.classList.add(LEVEL_CLASSES[level]);

    // Strength text
    const i18nKey = 'strength.' + level;
    dom.strengthText.textContent = i18n.t ? i18n.t(i18nKey) : level;

    // Score
    dom.scoreDisplay.textContent = score + '/100';

    // Crack time
    dom.crackTime.textContent = crackTimeText;

    // Criteria checks
    dom.criteriaLength.className = 'criteria-item ' + (checks.length ? 'met' : 'unmet');
    dom.criteriaUpper.className = 'criteria-item ' + (checks.upper ? 'met' : 'unmet');
    dom.criteriaLower.className = 'criteria-item ' + (checks.lower ? 'met' : 'unmet');
    dom.criteriaNumber.className = 'criteria-item ' + (checks.number ? 'met' : 'unmet');
    dom.criteriaSpecial.className = 'criteria-item ' + (checks.special ? 'met' : 'unmet');
    dom.criteriaCommon.className = 'criteria-item ' + (checks.common ? 'met' : 'unmet');
  }

  function resetUI() {
    dom.strengthBar.style.width = '0%';
    dom.strengthBar.style.background = '#e2e8f0';
    Object.values(LEVEL_CLASSES).forEach(cls => dom.strengthBar.classList.remove(cls));
    dom.strengthText.textContent = '—';
    dom.scoreDisplay.textContent = '0/100';
    dom.crackTime.textContent = '—';
    ['length', 'upper', 'lower', 'number', 'special', 'common'].forEach(k => {
      dom['criteria' + k.charAt(0).toUpperCase() + k.slice(1)].className = 'criteria-item';
    });
  }

  // ─── Generator ─────────────────────────────────────────────────────────
  function generatePassword(length) {
    length = length || 20;
    const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // no I/O to avoid confusion
    const lower = 'abcdefghjkmnpqrstuvwxyz';
    const numbers = '23456789'; // no 0/1
    const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    const all = upper + lower + numbers + special;

    // Guarantee at least one of each type
    let pw = '';
    pw += upper[Math.floor(Math.random() * upper.length)];
    pw += lower[Math.floor(Math.random() * lower.length)];
    pw += numbers[Math.floor(Math.random() * numbers.length)];
    pw += special[Math.floor(Math.random() * special.length)];

    for (let i = pw.length; i < length; i++) {
      pw += all[Math.floor(Math.random() * all.length)];
    }

    // Shuffle using Fisher-Yates
    const arr = pw.split('');
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr.join('');
  }

  // ─── Copy ──────────────────────────────────────────────────────────────
  function copyToClipboard(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showCopiedFeedback();
      }).catch(() => {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showCopiedFeedback();
    } catch (e) {
      // silently fail
    }
    document.body.removeChild(ta);
  }

  function showCopiedFeedback() {
    const btn = dom.copyBtn;
    const orig = btn.textContent;
    btn.textContent = i18n.t ? i18n.t('copied') : 'Copied!';
    btn.classList.add('copied-flash');
    setTimeout(() => {
      btn.textContent = orig;
      btn.classList.remove('copied-flash');
    }, 2000);
  }

  // ─── Event Handlers ────────────────────────────────────────────────────
  function handleCheck() {
    const pw = dom.passwordInput.value;
    if (!pw) {
      resetUI();
      return;
    }
    const result = checkPassword(pw);
    updateUI(result);
  }

  function handleGenerate() {
    const pw = generatePassword();
    dom.generatedPassword.textContent = pw;
    dom.generatedDisplay.style.display = 'flex';
    dom.generatedPassword.dataset.password = pw;
    // Also fill the input and check it
    dom.passwordInput.value = pw;
    handleCheck();
  }

  function handleCopy() {
    const pw = dom.generatedPassword.dataset.password || dom.generatedPassword.textContent;
    copyToClipboard(pw);
  }

  // ─── Re-translate dynamic content ─────────────────────────────────────
  function reTranslate() {
    // Update strength text if visible
    if (dom.strengthText.textContent !== '—' && dom.strengthText.textContent !== '') {
      // Re-check to update text
      handleCheck();
    }
    // Update button text from data attributes
    dom.strengthText.textContent = dom.strengthText.textContent; // placeholder
  }

  // ─── Init ──────────────────────────────────────────────────────────────
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', _init);
    } else {
      _init();
    }
  }

  function _init() {
    initDOM();
    if (!dom.passwordInput) return;

    resetUI();
    dom.generatedDisplay.style.display = 'none';

    // Real-time check on input
    dom.passwordInput.addEventListener('input', handleCheck);

    // Check button
    dom.checkBtn.addEventListener('click', handleCheck);

    // Generate button
    dom.generateBtn.addEventListener('click', handleGenerate);

    // Copy button
    dom.copyBtn.addEventListener('click', handleCopy);

    // Re-translate on language change
    if (typeof i18n !== 'undefined' && i18n.onChange) {
      i18n.onChange(function () {
        handleCheck();
        // Update generated pw label
      });
    }

    // Check on Enter key
    dom.passwordInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') handleCheck();
    });
  }

  init();

})();