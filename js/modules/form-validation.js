/* Validation du formulaire de contact — propriétaire : Islem.
   Déjà importé et appelé par js/main.js : ce fichier n'a pas besoin que main.js soit modifié.

   Fonctionnement : le formulaire [data-contact-form] (novalidate) est vérifié à l'envoi.
   Les règles viennent des attributs HTML (required, type="email", minlength) et les messages
   d'erreur des attributs data-error-required / -minlength / -email / -pattern de chaque champ :
   le texte reste dans le HTML, le module ne contient que la logique.

   Accessibilité : chaque erreur est écrite dans le <p class="form-field__error"> du champ (lié par
   aria-describedby), le champ reçoit aria-invalid="true", le premier champ en erreur reçoit le focus,
   et une notification (zone aria-live existante, via notify()) résume le problème.

   IMPORTANT : GlowCare n'a aucun serveur. Après validation, le module ne prétend JAMAIS avoir
   envoyé le message : il affiche un encart [data-contact-status] et une notification qui le disent. */
import { notify } from './notifications.js';

/* Une adresse e-mail simple : partie locale, @, domaine avec au moins un point et une extension de
   2 lettres minimum ; pas d'espace, pas de points consécutifs ni en début/fin de partie.
   Plus stricte que le type="email" natif, qui accepte « a@b ». */
const EMAIL_PATTERN = /^[^\s@.]+(\.[^\s@.]+)*@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;

/* Noms et prénoms : lettres de toutes langues (accents, arabe…), espaces, apostrophes, tirets. */
const NAME_PATTERN = /^\p{L}[\p{L}'’ -]*$/u;

/* Retourne le message d'erreur d'un champ, ou '' s'il est valide. */
function getError(field) {
  const value = field.value.trim();
  const message = (key, fallback) => field.dataset[`error${key}`] || fallback;

  if (field.required && value === '') {
    return message('Required', 'Ce champ est obligatoire.');
  }
  if (value === '') return ''; // champ facultatif vide : rien à vérifier

  if (field.type === 'email' && !EMAIL_PATTERN.test(value)) {
    return message('Email', 'Saisissez une adresse e-mail valide.');
  }
  if (field.minLength > 0 && value.length < field.minLength) {
    return message('Minlength', `Saisissez au moins ${field.minLength} caractères.`);
  }
  if (field.dataset.validateAs === 'name' && !NAME_PATTERN.test(value)) {
    return message('Pattern', 'Ce champ contient des caractères non autorisés.');
  }
  return '';
}

/* Affiche (ou efface) l'erreur d'un champ. */
function setError(field, message) {
  const wrapper = field.closest('.form-field');
  const errorElement = document.getElementById(`${field.id}-error`);
  wrapper.classList.toggle('form-field--invalid', message !== '');
  if (message) {
    field.setAttribute('aria-invalid', 'true');
  } else {
    field.removeAttribute('aria-invalid');
  }
  if (errorElement) errorElement.textContent = message;
}

function labelOf(field) {
  const label = document.querySelector(`label[for="${field.id}"]`);
  // Le libellé contient un « * » décoratif : on ne garde que le texte du nom du champ.
  return label ? label.firstChild.textContent.trim() : field.name;
}

export function initFormValidation() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const fields = [...form.querySelectorAll('input, textarea')];
  const status = form.querySelector('[data-contact-status]');

  const hideStatus = () => { if (status) status.hidden = true; };

  // Retour immédiat : on vérifie à la sortie d'un champ déjà rempli ou déjà en erreur
  // (un champ vide qu'on traverse au clavier n'est pas signalé avant l'envoi).
  form.addEventListener('focusout', (event) => {
    const field = event.target;
    if (!fields.includes(field)) return;
    if (field.value.trim() !== '' || field.hasAttribute('aria-invalid')) {
      setError(field, getError(field));
    }
  });

  // Dès que la personne corrige un champ en erreur, l'erreur disparaît si le champ devient valide.
  form.addEventListener('input', (event) => {
    const field = event.target;
    if (!fields.includes(field)) return;
    hideStatus();
    if (field.hasAttribute('aria-invalid')) setError(field, getError(field));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const invalidFields = fields.filter((field) => {
      const message = getError(field);
      setError(field, message);
      return message !== '';
    });

    if (invalidFields.length > 0) {
      hideStatus();
      invalidFields[0].focus();
      const names = invalidFields.map(labelOf).join(', ');
      const count = invalidFields.length;
      notify(
        `${count} champ${count > 1 ? 's' : ''} à corriger : ${names}.`,
        { type: 'error' }
      );
      return;
    }

    // Aucun service d'envoi n'est configuré : on le dit clairement, on ne simule pas un envoi.
    if (status) status.hidden = false;
    notify(
      'Formulaire valide, mais aucun message n\u2019a été envoyé : GlowCare est un site fictif sans serveur.',
      { duration: 8000 }
    );
  });
}
