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
// Exemple d'utilisation dans un formulaire HTML :
//
// <input type="text" oninput="onlyLetters(this)"     name="nom"       />
// <input type="text" oninput="formatCardNumber(this)" name="numero_cb" maxlength="19" />
// <input type="text" oninput="formatExpiry(this)"    name="expiry"    maxlength="5"  />
// <input type="text" oninput="onlyDigits(this)"      name="cvv"       maxlength="3"  />
// ============================================================
