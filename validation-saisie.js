// ============================================================
// Fonctions JS pour forcer l'utilisateur à entrer des lettres
// ou des chiffres dans les champs de formulaire
// ============================================================


// Autorise uniquement les lettres et les espaces (ex: "Dupont Axel")
function onlyLetters(input) {
  // Supprime tout caractère qui n'est pas une lettre (a-z, A-Z) ou un espace
  input.value = input.value.replace(/[^a-zA-Z\s]/g, '');
}

// Formate un numéro de carte en groupes de 4 chiffres (ex: "1234 5678 9012 3456")
function formatCardNumber(input) {
  input.value = input.value
    .replace(/[^0-9]/g, '')      // Supprime tout ce qui n'est pas un chiffre
    .match(/.{1,4}/g)            // Découpe en groupes de 4 caractères max
    ?.join(' ') || '';           // Réunit les groupes avec un espace, ou vide si rien
}

// Formate une date d'expiration au format MM/AA (ex: "12/26")
function formatExpiry(input) {
  input.value = input.value
    .replace(/[^0-9]/g, '')      // Supprime tout ce qui n'est pas un chiffre
    .match(/.{1,2}/g)            // Découpe en groupes de 2 caractères max
    ?.join('/') || '';           // Réunit les groupes avec un slash, ou vide si rien
}

// Autorise uniquement les chiffres (ex: CVV "123")
function onlyDigits(input) {
  // Supprime tout caractère qui n'est pas un chiffre
  input.value = input.value.replace(/[^0-9]/g, '');
}


// ============================================================
// Exemple d'utilisation dans un formulaire HTML sans fichier JS:

            <label>Nom et prenom (Figurant sur la carte) </label>
            <input type="text" oninput="this.value = this.value.replace(/[^a-zA-Z]/g,'') "name="nom" placeholder="Dupont axel" required />
          </div>
          <div class="field-group">
            <label>Numéro de carte</label>
            <input type="text" oninput="this.value = this.value.replace(/[^0-9]/g,'').match(/.{1,4}/g)?.join(' ') || '' " name="numero_cb" placeholder="1234 5678 9012 3456" maxlength="19" required />
          </div>
          <div class="fields-row">
            <div class="field-group">
              <label>Mois / Année</label>
              <input type="text" oninput="this.value = this.value.replace(/[^0-9]/g,'').match(/.{1,2}/g)?.join('/') || '' " name="expiry"  placeholder="MM/AA" maxlength="5" required />
            </div>
            <div class="field-group">
              <label>CVV</label>
              <input type="text" oninput="this.value = this.value.replace(/[^0-9]/g,'')" name="cvv"  placeholder="123" maxlength="3" required />
            </div>
// ============================================================
