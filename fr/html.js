/* French texts of the HTML editor: the bar, the work area (code, preview,
   document settings, insert, files, outline), its dialogs and messages,
   and the problems the editor finds in the code. What all editors share is
   in common.js; how the dictionaries are used is described in
   i18n.js. Names of documents, files, elements and attributes stay as they
   are: the patterns copy them into the French text. */

import { formatTime, getPlural } from './format.js';

/* French: 0 and 1 take the singular */

/* "1,234" -> "1 234" (French thousands separator: narrow no-break space) */
/**
 * Writes the thousands separator of the language into a number ("1,234").
 * @param {string} s - the number with English separators.
 * @returns {string} the text in the language.
 */
const formatThousands = s => s.replace(/,/g, ' ');
/* "123 bytes" / "1.5 KB" -> French unit and decimal comma */
/**
 * Translates the unit of a size text ("123 bytes").
 * @param {string} s - the English size text.
 * @returns {string} the text in the language.
 */
const formatSize = s => s.replace(/ bytes$/, ' octets').replace(/ B$/, ' o').replace(/ KB$/, ' Ko').replace(/ MB$/, ' Mo').replace(/(\d)\.(\d)/, '$1,$2');

/* When a document was last changed (files.js): "just now", "5 min ago", "Oct 25, 2026" … */

/* Reasons a ZIP could not be opened (app.js openZip) */
const ZIP = { 'it is not a ZIP file': 'ce n’est pas un fichier ZIP', 'there is no .html file in it': 'il ne contient aucun fichier .html' };

export default {
    text: {
        // Editing in place: Enter and Shift+Enter
        "Editing in the preview - Enter: new paragraph, Shift+Enter: new line, Ctrl+Enter or a click elsewhere keeps it, Escape cancels": "Modification dans l’aperçu - Entrée : nouveau paragraphe, Maj+Entrée : nouvelle ligne, Ctrl+Entrée ou un clic ailleurs valide, Échap annule",
        /* ---------- Top bar ---------- */
        'HTML Editor - home': 'Éditeur HTML - accueil',
        'HTML Editor': 'Éditeur HTML',
        'File': 'Fichier',
        'My documents (Ctrl+O)': 'Mes documents (Ctrl+O)',
        'My documents': 'Mes documents',
        'New document, or start this one over': 'Nouveau document, ou recommencer celui-ci',
        'New': 'Nouveau',
        'New blank page': 'Nouvelle page vide',
        'An empty HTML page - your other documents stay as they are': 'Une page HTML vide - vos autres documents restent tels quels',
        'Landing page': 'Page de destination',
        'A big header, three features and a footer': 'Un grand en-tête, trois atouts et un pied de page',
        'Article': 'Article',
        'Title, sections, a quote and a list': 'Titre, sections, une citation et une liste',
        'Contact form': 'Formulaire de contact',
        'Name, email and message with labels': 'Nom, e-mail et message avec libellés',
        'Email newsletter': 'Lettre d’information',
        'An email layout with a table': 'Une mise en page d’e-mail avec un tableau',
        'The welcome example': 'L’exemple de bienvenue',
        'Shows what the editor can do': 'Montre ce que l’éditeur sait faire',
        'Start this document over': 'Recommencer ce document',
        'Keeps the head, empties the body - "Undo" brings it back': 'Conserve le head, vide le body - « Annuler » le rétablit',
        'Open an .html file (or a picture, stylesheet or ZIP) from your computer (you can also drag it into the window)':
            'Ouvrir un fichier .html (ou une image, une feuille de style ou un ZIP) depuis votre ordinateur (vous pouvez aussi le glisser dans la fenêtre)',
        'Open file…': 'Ouvrir un fichier…',
        'Undo the last change (Ctrl+Z)': 'Annuler la dernière modification (Ctrl+Z)',
        'Undo': 'Annuler',
        'Redo the change you just undid (Ctrl+Y)': 'Rétablir la modification annulée (Ctrl+Y)',
        'Redo': 'Rétablir',
        'Output': 'Sortie',
        'Color theme': 'Thème de couleurs',
        'Light theme': 'Thème clair',
        'Dark theme': 'Thème sombre',
        'Same as your system setting': 'Comme le réglage de votre système',
        'Automatic theme (system setting)': 'Thème automatique (réglage du système)',
        'Let any AI write in this editor': 'Laisser n’importe quelle IA écrire dans cet éditeur',
        'AI Assistant': 'Assistant IA',
        'Save to your own server and embed the editor in your website': 'Enregistrer sur votre propre serveur et intégrer l’éditeur dans votre site web',
        'Save to server': 'Enregistrer sur un serveur',
        'How it works and keyboard shortcuts (?)': 'Fonctionnement et raccourcis clavier (?)',
        'Help': 'Aide',
        'Save the page as an .html file - with its files as ZIP (Ctrl+S)': 'Enregistrer la page en fichier .html - avec ses fichiers en ZIP (Ctrl+S)',
        'Download .html': 'Télécharger le .html',
        'HTML, one file with everything inside, ZIP, PDF and text (Ctrl+E)': 'HTML, un seul fichier avec tout dedans, ZIP, PDF et texte (Ctrl+E)',
        'Export…': 'Exporter…',

        /* ---------- Views and work area ---------- */
        'View': 'Affichage',
        'Edit': 'Modifier',
        'Side panel': 'Panneau latéral',
        'Preview': 'Aperçu',
        'Document': 'Document',
        'HTML code': 'Code HTML',
        'Copy the HTML code to the clipboard': 'Copier le code HTML dans le presse-papiers',
        'Copy code': 'Copier le code',
        'Copy': 'Copier',
        'Indent every line by the depth of its elements': 'Indenter chaque ligne selon la profondeur de ses éléments',
        'Tidy up': 'Mettre en ordre',
        'Drag to change the width of the code area': 'Faire glisser pour modifier la largeur de la zone de code',
        'Drag to change the width': 'Faire glisser pour modifier la largeur',
        'Formatting': 'Mise en forme',
        'Bold (Ctrl+B)': 'Gras (Ctrl+B)',
        'Bold': 'Gras',
        'Italic (Ctrl+I)': 'Italique (Ctrl+I)',
        'Italic': 'Italique',
        'Underline (Ctrl+U)': 'Souligné (Ctrl+U)',
        'Underline': 'Souligné',
        'Heading': 'Titre',
        'Bulleted list': 'Liste à puces',
        'Numbered list': 'Liste numérotée',
        'Table': 'Tableau',
        'Picture': 'Image',
        'Width of the preview': 'Largeur de l’aperçu',
        'As wide as the preview': 'Aussi large que l’aperçu',
        'Full width': 'Pleine largeur',
        'Tablet (768 pixels wide)': 'Tablette (768 pixels de large)',
        'Tablet width': 'Largeur tablette',
        'Phone (390 pixels wide)': 'Téléphone (390 pixels de large)',
        'Phone width': 'Largeur téléphone',
        'Preview of the page: click text to edit it, or anything else to jump to its place in the code':
            'Aperçu de la page : cliquez sur un texte pour le modifier, ou ailleurs pour aller à sa place dans le code',
        'Preview of the page': 'Aperçu de la page',
        'Updating…': 'Mise à jour…',
        'Title, language, description and the stylesheets of the page': 'Titre, langue, description et feuilles de style de la page',
        'Ready-made pieces: structure, text, lists, media, forms, head': 'Éléments prêts à l’emploi : structure, texte, listes, médias, formulaires, head',
        'Insert': 'Insérer',
        'The pictures and other files of this document': 'Les images et autres fichiers de ce document',
        'Files': 'Fichiers',
        'The headings of the page': 'Les titres de la page',
        'Outline': 'Plan',
        'The headings of the page. Click one to go there in the code and in the preview.':
            'Les titres de la page. Cliquez sur l’un d’eux pour y aller dans le code et dans l’aperçu.',
        'No headings yet - add one with <h1> … <h6>.': 'Pas encore de titres - ajoutez-en un avec <h1> … <h6>.',
        'Open it here': 'L’ouvrir ici',
        'Drop the .html file, picture or stylesheet here': 'Déposez ici le fichier .html, l’image ou la feuille de style',

        /* Problems above the code */
        'Hide': 'Masquer',
        'Show': 'Afficher',

        /* ---------- Insert tab ---------- */
        'Structure': 'Structure',
        'Heading 1': 'Titre 1',
        'Heading 2': 'Titre 2',
        'Heading 3': 'Titre 3',
        'Heading 4': 'Titre 4',
        'Paragraph': 'Paragraphe',
        'Section': 'Section',
        'Header': 'En-tête',
        'Navigation bar': 'Navigation',
        'Main content': 'Contenu principal',
        'Footer': 'Pied de page',
        'Box': 'Boîte',
        'Fold-out (details)': 'Bloc dépliable (details)',
        'Dividing line': 'Séparateur',
        'Apply page breaks': 'Appliquer les sauts de page',
        'New page': 'Nouvelle page',
        'Line break': 'Saut de ligne',
        'Comment': 'Commentaire',
        'Lists and tables': 'Listes et tableaux',
        '• Bulleted list': '• Liste à puces',
        '1. Numbered list': '1. Liste numérotée',
        'Description list': 'Liste descriptive',
        'Highlighted': 'Surligné',
        'Small print': 'Petits caractères',
        'Code in the text': 'Code dans le texte',
        'x² Superscript': 'x² Exposant',
        'x₁ Subscript': 'x₁ Indice',
        'Quote': 'Citation',
        'Program code': 'Code source',
        'Inline part (span)': 'Segment (span)',
        'Media': 'Médias',
        'Figure with caption': 'Figure légendée',
        'Video player': 'Lecteur vidéo',
        'Audio player': 'Lecteur audio',
        'The files of the page have their own tab:': 'Les fichiers de la page ont leur propre onglet :',
        'Forms': 'Formulaires',
        'Form': 'Formulaire',
        'Text field': 'Champ de texte',
        'Email field': 'Champ e-mail',
        'Text area': 'Zone de texte',
        'Choice list': 'Liste de choix',
        'Tick box': 'Case à cocher',
        'Radio buttons': 'Boutons radio',
        'Button': 'Bouton',
        'Head': 'Tête (head)',
        'Character set': 'Jeu de caractères',
        'The character set: <meta charset="utf-8">': 'Le jeu de caractères : <meta charset="utf-8">',
        'Fits phone screens: <meta name="viewport">': 'Adapté aux écrans de téléphone : <meta name="viewport">',
        'Description': 'Description',
        'For search engines: <meta name="description">': 'Pour les moteurs de recherche : <meta name="description">',
        'Shared links': 'Liens partagés',
        'Title, description and picture for shared links (Open Graph)': 'Titre, description et image pour les liens partagés (Open Graph)',
        'Stylesheet file': 'Feuille de style',
        'A stylesheet file: <link rel="stylesheet">': 'Un fichier de feuille de style : <link rel="stylesheet">',
        'Style block': 'Bloc de style',
        'CSS in the page: <style> … </style>': 'CSS dans la page : <style> … </style>',
        'Tab icon': 'Icône d’onglet',
        'The icon in the browser tab: <link rel="icon">': 'L’icône dans l’onglet du navigateur : <link rel="icon">',
        'Special characters': 'Caractères spéciaux',
        'Insert &nbsp; (no-break space)': 'Insérer &nbsp; (espace insécable)',
        'Insert &shy; (soft hyphen)': 'Insérer &shy; (trait d’union conditionnel)',

        /* ---------- Files tab ---------- */
        'Add files…': 'Ajouter des fichiers…',
        'No files yet': 'Pas encore de fichiers',
        'Missing in this document': 'Manquantes dans ce document',
        'Add file…': 'Ajouter un fichier…',
        'Show where it is used': 'Afficher où il est utilisé',
        'A picture (img) at the cursor': 'Une image (img) au curseur',
        'A link to the stylesheet in the head': 'Un lien vers la feuille de style dans le head',
        'A reference to the file at the cursor': 'Une référence au fichier au curseur',
        'A figure with caption at the cursor': 'Une figure avec légende au curseur',
        'As figure': 'En figure',
        'Rename - the code is changed along': 'Renommer - le code est modifié en conséquence',
        'Rename': 'Renommer',
        'Choose another file, keep the name': 'Choisir un autre fichier, garder le nom',
        'Replace': 'Remplacer',
        'Download the file': 'Télécharger le fichier',
        'Download': 'Télécharger',
        'Remove the file from this document': 'Retirer le fichier de ce document',
        'Remove': 'Retirer',
        'New name': 'Nouveau nom',

        /* ---------- Document tab ---------- */
        'Title': 'Titre',
        '(in the browser tab and in search results)': '(dans l’onglet du navigateur et dans les résultats de recherche)',
        'Language': 'Langue',
        '(for search engines)': '(pour les moteurs de recherche)',
        'Author': 'Auteur',
        'Characters as UTF-8 (meta charset)': 'Caractères en UTF-8 (meta charset)',
        'Fits phone screens (meta viewport)': 'Adapté aux écrans de téléphone (meta viewport)',
        'Linked stylesheets': 'Feuilles de style liées',
        'No stylesheet is linked.': 'Aucune feuille de style n’est liée.',
        'Add a .css file in the Files tab to link it here.': 'Ajoutez un fichier .css dans l’onglet Fichiers pour le lier ici.',
        'Stylesheet of this document': 'Feuille de style de ce document',
        'Link it': 'La lier',
        'from the web': 'du web',
        'a file of this document': 'un fichier de ce document',
        'missing': 'manquant',
        'Show it in the code': 'L’afficher dans le code',
        'Not set': 'Non défini',
        'English (en)': 'Anglais (en)',
        'English, US (en-US)': 'Anglais, États-Unis (en-US)',
        'English, UK (en-GB)': 'Anglais, Royaume-Uni (en-GB)',
        'German (de)': 'Allemand (de)',
        'German, Switzerland (de-CH)': 'Allemand, Suisse (de-CH)',
        'German, Germany (de-DE)': 'Allemand, Allemagne (de-DE)',
        'French (fr)': 'Français (fr)',
        'Italian (it)': 'Italien (it)',
        'Spanish (es)': 'Espagnol (es)',
        'Portuguese (pt)': 'Portugais (pt)',
        'Dutch (nl)': 'Néerlandais (nl)',
        'elements · about': 'éléments · environ',
        'element · about': 'élément · environ',
        'words ·': 'mots ·',
        'headings ·': 'titres ·',
        'heading ·': 'titre ·',
        'files': 'fichiers',
        'file': 'fichier',
        'Make it a complete page': 'En faire une page complète',

        /* ---------- Export ---------- */
        'Close': 'Fermer',
        'File name': 'Nom du fichier',
        'Page': 'Page',
        'HTML page (.html)': 'Page HTML (.html)',
        'One HTML file with its files inside': 'Un fichier HTML avec ses fichiers inclus',
        'HTML with its files (ZIP)': 'HTML avec ses fichiers (ZIP)',
        'PDF (print or save as PDF)': 'PDF (imprimer ou enregistrer en PDF)',
        'Plain text': 'Texte brut',
        'Result': 'Résultat',
        'Download everything at once: .html, its files, the HTML with the files inside and the text':
            'Tout télécharger d’un coup : .html, ses fichiers, le HTML avec les fichiers inclus et le texte',
        'All formats (ZIP)': 'Tous les formats (ZIP)',
        'Print / Save as PDF': 'Imprimer / Enregistrer en PDF',
        '(The page with its files inside is created when you download or copy it.)':
            '(La page avec ses fichiers inclus est créée au moment du téléchargement ou de la copie.)',

        /* ---------- My documents ---------- */
        'Search by name': 'Rechercher par nom',
        'Search your documents': 'Rechercher dans vos documents',
        'Open an .html file from your computer as a new document': 'Ouvrir un fichier .html de votre ordinateur comme nouveau document',
        'New document': 'Nouveau document',
        'Click a document to open it. They are stored only in this browser - nothing is uploaded. Clearing the browser\'s site data removes them, so download the ones you want to keep.':
            'Cliquez sur un document pour l’ouvrir. Ils sont conservés uniquement dans ce navigateur - rien n’est envoyé. Effacer les données de site du navigateur les supprime : téléchargez ceux que vous voulez garder.',
        'Download every document as an .html file (with its files) in one ZIP': 'Télécharger tous les documents en fichiers .html (avec leurs fichiers) dans un seul ZIP',
        'Download all (ZIP)': 'Tout télécharger (ZIP)',
        'Duplicate': 'Dupliquer',
        'Download as .html': 'Télécharger en .html',
        'Delete': 'Supprimer',
        'This document is open': 'Ce document est ouvert',
        'Click to open this document': 'Cliquez pour ouvrir ce document',
        'No documents yet.': 'Pas encore de documents.',

        /* ---------- AI Assistant ---------- */
        'Any AI can write with you - ChatGPT, Claude, Gemini, Copilot.': 'N’importe quelle IA peut écrire avec vous - ChatGPT, Claude, Gemini, Copilot.',
        'Connected AI': 'IA connectée',
        'Connected to': 'Connecté à',
        'the AI sends its result there, and it opens here.': 'l’IA y envoie son résultat, et il s’ouvre ici.',
        'What': 'Ce que',
        'tells the AI': 'indique à l’IA',
        'The AI should': 'L’IA doit',
        'Change “': 'Modifier « ',
        '”': ' »',
        'Make a new document': 'Créer un nouveau document',
        'The AI\'s answer (or press Ctrl+V anywhere):': 'La réponse de l’IA (ou Ctrl+V n’importe où) :',
        'The document travels in the link after the “#”, which no server sees. What you paste into your AI is handled by its provider.':
            'Le document voyage dans le lien après le « # », qu’aucun serveur ne voit. Ce que vous collez dans votre IA est traité par son fournisseur.',
        'The prompt - copy it with Ctrl+C': 'Le prompt - copiez-le avec Ctrl+C',
        'Copy prompt': 'Copier le prompt',
        /* the step with the link, also when the editor sets it anew (text by text) */
        'The AI answers with a link: click it, or paste the whole answer below.': 'L’IA répond par un lien : cliquez dessus, ou collez toute la réponse ci-dessous.',
        'takes it back.': 'l’annule.',
        'The AI answers with a link:': 'L’IA répond par un lien :',
        'paste its whole answer below': 'collez toute sa réponse ci-dessous',
        '(a clicked link opens a separate editor).': '(un lien cliqué ouvre un éditeur séparé).',
        '(no key yet)': '(pas encore de clé)',
        '(key valid while the editor is open)': '(clé valable tant que l’éditeur est ouvert)',
        'The link could not be read': 'Le lien n’a pas pu être lu',
        'The document in this link is incomplete or damaged. If the AI\'s link was split over several lines (as in a terminal), copy the whole answer and paste it into the editor with Ctrl+V - the editor joins the lines.':
            'Le document de ce lien est incomplet ou endommagé. Si le lien de l’IA a été coupé sur plusieurs lignes (comme dans un terminal), copiez toute la réponse et collez-la dans l’éditeur avec Ctrl+V - l’éditeur réunit les lignes.',
        'Loading…': 'Chargement…',
        'Taken over by your editor': 'Reçu par votre éditeur',
        'The document is now in the HTML Editor tab you already had open. Switch to that tab, or open it here.':
            'Le document se trouve maintenant dans l’onglet de l’éditeur HTML que vous aviez déjà ouvert. Passez à cet onglet ou ouvrez-le ici.',
        'Copying is not allowed here - it is selected below: press Ctrl+C (⌘C)': 'La copie n’est pas autorisée ici - le texte est sélectionné ci-dessous : appuyez sur Ctrl+C (⌘C)',
        'Paste it into your AI and say what it should write.': 'Collez-le dans votre IA et dites-lui ce qu’elle doit écrire.',
        'Prompt copied - paste it into your AI and say what it should write': 'Prompt copié - collez-le dans votre IA et dites-lui ce qu’elle doit écrire',
        'This link is incomplete or damaged - please ask the AI to send it again': 'Ce lien est incomplet ou endommagé - demandez à l’IA de le renvoyer',

        /* ---------- Save to your server ---------- */
        'Save to your server': 'Enregistrer sur votre serveur',
        'Webhook address': 'Adresse du webhook',
        'https://example.com/api/html': 'https://example.com/api/html',
        '(optional, sent as "Authorization: Bearer …"; kept until this tab is closed)': '(facultatif, envoyé comme « Authorization: Bearer … » ; conservé jusqu’à la fermeture de cet onglet)',
        'Send automatically a few seconds after each change (otherwise only when you click': 'Envoyer automatiquement quelques secondes après chaque modification (sinon seulement quand vous cliquez sur',
        'or press Ctrl+S)': 'ou appuyez sur Ctrl+S)',
        'Only for “': 'Seulement pour « ',
        '” (other documents use the general address)': ' » (les autres documents utilisent l’adresse générale)',
        'What your server receives': 'Ce que reçoit votre serveur',
        'A POST request with JSON (your server must allow CORS from https://html.giit.ch):': 'Une requête POST avec du JSON (votre serveur doit autoriser CORS depuis https://html.giit.ch) :',
        'Embed the editor in your website': 'Intégrer l’éditeur dans votre site web',
        'Send now': 'Envoyer maintenant',
        'Save setting': 'Enregistrer le réglage',

        /* ---------- Help ---------- */
        'How it works': 'Fonctionnement',
        'Keyboard shortcuts': 'Raccourcis clavier',
        'Bold / italic / underline the selected text': 'Mettre le texte sélectionné en gras / italique / souligné',
        'Show the cursor\'s place in the preview': 'Montrer la position du curseur dans l’aperçu',
        'Indent / outdent': 'Augmenter / diminuer le retrait',
        'Undo / redo': 'Annuler / rétablir',
        'Save (download .html, or to your server) / export': 'Enregistrer (télécharger le .html, ou sur votre serveur) / exporter',
        'Print / save as PDF': 'Imprimer / enregistrer en PDF',

        /* ---------- Messages ---------- */
        'The browser storage is full - download and delete documents under "My documents"': 'Le stockage du navigateur est plein - téléchargez et supprimez des documents sous « Mes documents »',
        'The browser storage is full - delete or download documents under "My documents" first': 'Le stockage du navigateur est plein - supprimez ou téléchargez d’abord des documents sous « Mes documents »',
        'The browser storage is full - delete or download some documents first': 'Le stockage du navigateur est plein - supprimez ou téléchargez d’abord quelques documents',
        'The browser storage is full': 'Le stockage du navigateur est plein',
        'Nothing to undo': 'Rien à annuler',
        'Nothing to redo': 'Rien à rétablir',
        'The code changed meanwhile - the edit was not used': 'Le code a changé entre-temps - la modification n’a pas été appliquée',
        'The code changed meanwhile - the picture was not moved': 'Le code a changé entre-temps - l’image n’a pas été déplacée',
        "The code changed meanwhile - the picture was not removed": "Le code a changé entre-temps - l’image n’a pas été retirée",
        'The file is removed from this document. Places that use it show nothing. "Undo" does not bring it back.':
            'Le fichier est retiré de ce document. Les endroits qui l’utilisent n’affichent rien. « Annuler » ne le rétablit pas.',
        'A document can keep pictures, stylesheets, scripts, fonts, PDFs, audio and video': 'Un document peut contenir des images, feuilles de style, scripts, polices, PDF, audio et vidéo',
        'The file is larger than 12 MB': 'Le fichier dépasse 12 Mo',
        'The file could not be read': 'Le fichier n’a pas pu être lu',
        'The code is now a complete page': 'Le code est maintenant une page complète',
        'The code is tidy already': 'Le code est déjà en ordre',
        'Code tidied up': 'Code mis en ordre',
        'This document is empty already': 'Ce document est déjà vide',
        'Everything between <body> and </body> is removed; the head (title, styles, meta tags) stays. "Undo" brings it back as long as the page is open.':
            'Tout ce qui se trouve entre <body> et </body> est supprimé ; le head (titre, styles, balises meta) reste. « Annuler » le rétablit tant que la page est ouverte.',
        'Everything is removed. "Undo" brings it back as long as the page is open.': 'Tout est supprimé. « Annuler » le rétablit tant que la page est ouverte.',
        'Start over': 'Recommencer',
        'The file is larger than 8 MB': 'Le fichier dépasse 8 Mo',
        'HTML pasted from the clipboard - "Undo" brings the old code back': 'HTML collé depuis le presse-papiers - « Annuler » rétablit l’ancien code',
        'This browser does not allow printing here': 'Ce navigateur ne permet pas d’imprimer ici',
        'Downloaded': 'Téléchargé',
        'ZIP downloaded: .html, its files, the page as one file and the text': 'ZIP téléchargé : .html, ses fichiers, la page en un seul fichier et le texte',
        'Copied to the clipboard': 'Copié dans le presse-papiers',
        'This browser does not allow copying this': 'Ce navigateur ne permet pas de copier ceci',
        'Code copied': 'Code copié',
        '.html with its files downloaded (ZIP)': '.html téléchargé avec ses fichiers (ZIP)',
        '.html downloaded': '.html téléchargé',
        'Add': 'Ajouter',
        'The document and its files are removed from this browser for good. Download it first if you want to keep a copy.':
            'Le document et ses fichiers sont définitivement supprimés de ce navigateur. Téléchargez-le d’abord si vous voulez en garder une copie.',

        /* ---------- Problems the editor finds (html.js) ---------- */
        'The comment <!-- is never closed - add -->': 'Le commentaire <!-- n’est jamais fermé - ajoutez -->',
        '<img> without alt - describe the picture (alt="…"), or alt="" if it only decorates': '<img> sans alt - décrivez l’image (alt="…"), ou alt="" si elle est seulement décorative',
        'No <!DOCTYPE html> at the top - browsers show the page in an older mode (quirks mode)': 'Pas de <!DOCTYPE html> en haut - les navigateurs affichent la page dans un ancien mode (quirks mode)',

        /* texts that stay the same in German (so they are not in the German pack), but not in French */
        'online': 'en ligne',
        'Token': 'Jeton',
        'Link': 'Lien',
        'Text': 'Texte',
        /* ---------- Template placeholders: views and box ---------- */
        'Show or hide the side panel': 'Afficher ou masquer le panneau latéral',
        'Examples': 'Exemples',
        'Template': 'Modèle',
        'View of the preview': 'Affichage de l’aperçu',
        'The template with its placeholders as written': 'Le modèle avec ses espaces réservés tels qu’ils sont écrits',
        'The examples could not be filled in - the preview shows the template': 'Les exemples n’ont pas pu être insérés - l’aperçu montre le modèle',
        'Placeholders': 'Espaces réservés',
        'The placeholders of the template - a click on one puts its tag at the cursor': 'Les espaces réservés du modèle - cliquez sur l’un d’eux pour insérer sa balise au curseur',
        'Shown': 'Affiché',
        'Hidden': 'Masqué',
        'example view': 'vue avec exemples',
        'template view': 'vue du modèle',
        'The page filled with the examples': 'La page remplie avec les exemples',
        /* ---------- Problems with their exact place (CSS, JavaScript, raw HTML, Markdown) ---------- */
        "The comment /* is never closed - add */": "Le commentaire /* n’est jamais fermé - ajoutez */",
        "This string is never closed - add the closing quote": "Cette chaîne n’est jamais fermée - ajoutez le guillemet fermant",
        "A selector is missing before {": "Il manque un sélecteur avant {",
        "A style attribute holds declarations only (property: value;) - remove the braces": "Un attribut style ne contient que des déclarations (property: value;) - supprimez les accolades",
        "This template string (`) is never closed - add `": "Cette chaîne de modèle (`) n’est jamais fermée - ajoutez `",
        "This regular expression is never closed - add / at its end": "Cette expression régulière n’est jamais fermée - ajoutez / à sa fin",
        "return stands outside a function": "return se trouve hors d’une fonction",
        "import and export need <script type=\"module\">": "import et export nécessitent <script type=\"module\">",
        "A name right after a number - add a space or an operator": "Un nom suit directement un nombre - ajoutez une espace ou un opérateur",
        "This number cannot be read": "Ce nombre est illisible",
        "Only a variable or a property can stand left of =": "Seule une variable ou une propriété peut se trouver à gauche de =",
        "This escape with \\ cannot be read": "Cet échappement avec \\ est illisible",
        "This regular expression cannot be read": "Cette expression régulière est illisible",
        "This is not allowed in strict mode (modules, classes, \"use strict\")": "Ceci n’est pas autorisé en mode strict (modules, classes, \"use strict\")",
        "The JavaScript cannot be read here - check the code at this place": "Le JavaScript est illisible ici - vérifiez le code à cet endroit",
        "The script ends too early - something is missing at its end": "Le script se termine trop tôt - il manque quelque chose à sa fin",
        "The JSON in this script cannot be read here - check commas, quotes and brackets": "Le JSON de ce script est illisible ici - vérifiez les virgules, les guillemets et les parenthèses",
    },

    html: {

        '<b>Export</b> also has <b>Open in another editor</b>: it converts the document and opens it as a new document there. Anything the other format cannot hold is listed first.':

            '<b>Exporter</b> propose aussi <b>Ouvrir dans un autre éditeur</b> : le document est converti et ouvert là-bas comme nouveau document. Ce que l’autre format ne peut pas contenir est listé d’abord.',

        '<b>Insert</b> &gt; <b>New page</b> sets a page break for printing and PDF; the preview shows it as a dashed line. Headings stay with their text and tables and pictures are not cut. In Export, <b>Apply page breaks</b> turns them off for a PDF.':

            '<b>Insérer</b> &gt; <b>Nouvelle page</b> place un saut de page pour l’impression et le PDF ; l’aperçu l’affiche en pointillés. Les titres restent avec leur texte, tableaux et images ne sont pas coupés. Dans <b>Exporter</b>, <b>Appliquer les sauts de page</b> les désactive pour un PDF.',
        /* Export */
        'The print dialog opens with the page as it is in the preview (without scripts). Choose <b>Save as PDF</b> (or "Microsoft Print to PDF") as the printer. In Chrome and Edge, untick "Headers and footers" and tick "Background graphics" if the page has colors. The text in the PDF can be selected.':
            'La boîte de dialogue d’impression s’ouvre avec la page telle qu’elle apparaît dans l’aperçu (sans scripts). Choisissez <b>Enregistrer au format PDF</b> (ou « Microsoft Print to PDF ») comme imprimante. Dans Chrome et Edge, décochez « En-têtes et pieds de page » et cochez « Graphiques d’arrière-plan » si la page a des couleurs. Le texte du PDF peut être sélectionné.',

        /* Document tab without a head */
        'This code has no <code>&lt;html&gt;</code> with a <code>&lt;head&gt;</code>, so it is shown as a part of a page. Title, language and description belong in the head.':
            'Ce code n’a pas de <code>&lt;html&gt;</code> avec un <code>&lt;head&gt;</code>, il est donc affiché comme une partie de page. Le titre, la langue et la description vont dans le head.',

        /* AI Assistant */
        'Click <b>Copy prompt</b>.': 'Cliquez sur <b>Copier le prompt</b>.',
        'The AI answers with a link: click it, or paste the whole answer below. <b>Undo</b> takes it back.':
            'L’IA répond par un lien : cliquez dessus, ou collez toute la réponse ci-dessous. <b>Annuler</b> l’annule.',
        'The AI answers with a link: <b>paste its whole answer below</b> (a clicked link opens a separate editor). <b>Undo</b> takes it back.':
            'L’IA répond par un lien : <b>collez toute sa réponse ci-dessous</b> (un lien cliqué ouvre un éditeur séparé). <b>Annuler</b> l’annule.',

        /* Save to your server */
        'The editor can send each saved version to your own server (a <b>webhook</b>), so your work is kept where you want it. Nothing is sent until you enter an address here.':
            'L’éditeur peut envoyer chaque version enregistrée à votre propre serveur (un <b>webhook</b>), pour que votre travail soit conservé là où vous le souhaitez. Rien n’est envoyé tant que vous n’avez pas saisi d’adresse ici.',
        'Also possible: <code>?src=&lt;URL of an .html file&gt;</code> opens a file, <code>&amp;webhook=&lt;URL&gt;</code> saves this document there. The editor can also open in a window of its own (<code>?embed=window</code>), and your page can hand it its own AI prompt and a session key so the AI sends its result to your server (<code>htmleditor:ai</code>, <code>htmleditor:key-request</code>) - see "Use the editor on your own website" below the editor. Details are in <a href="/llms.txt">llms.txt</a>.':
            'Également possible : <code>?src=&lt;URL of an .html file&gt;</code> ouvre un fichier, <code>&amp;webhook=&lt;URL&gt;</code> y enregistre ce document. L’éditeur peut aussi s’ouvrir dans sa propre fenêtre (<code>?embed=window</code>), et votre page peut lui transmettre son propre prompt d’IA et une clé de session pour que l’IA envoie son résultat à votre serveur (<code>htmleditor:ai</code>, <code>htmleditor:key-request</code>) - voir « Utiliser l’éditeur sur votre propre site web » sous l’éditeur. Les détails se trouvent dans <a href="/llms.txt">llms.txt</a>.',

        /* Help */
        '<b>Write</b> HTML on the left - or start with <b>New</b> and one of the templates. The preview shows the page as you type.':
            '<b>Écrivez</b> du HTML à gauche - ou commencez par <b>Nouveau</b> et l’un des modèles. L’aperçu montre la page au fil de la saisie.',
        '<b>Click text in the preview</b> to edit it right there. Enter starts a new paragraph; Shift+Enter inserts a line break. Ctrl+Enter (Cmd+Enter on macOS) or a click elsewhere applies the edit; Escape cancels. Each edit is one step for Undo. A click on a picture or any other element jumps to its place in the code. The element at the code cursor gets a frame in the preview.':
            '<b>Cliquez sur un texte dans l’aperçu</b> pour le modifier sur place. Entrée commence un nouveau paragraphe ; Maj+Entrée insère un saut de ligne. Ctrl+Entrée (Cmd+Entrée sous macOS) ou un clic ailleurs valide la modification ; Échap l’annule. Chaque modification s’annule en une seule étape. Un clic sur une image ou tout autre élément mène à sa place dans le code. L’élément au curseur du code est encadré dans l’aperçu.',
        '<b>Document</b> on the right sets title, language and description of the page; <b>Insert</b> has ready-made pieces (headings, lists, tables, media, form fields, meta tags); <b>Files</b> holds the pictures, stylesheets and fonts of the page; <b>Outline</b> lists the headings.':
            '<b>Document</b> à droite règle le titre, la langue et la description de la page ; <b>Insérer</b> propose des éléments prêts à l’emploi (titres, listes, tableaux, médias, champs de formulaire, balises meta) ; <b>Fichiers</b> contient les images, feuilles de style et polices de la page ; <b>Plan</b> liste les titres.',
        'Problems in the code (an unclosed <code>&lt;div&gt;</code>, a picture without <code>alt</code>, a missing file) are listed above the code - click one to go there.':
            'Les problèmes dans le code (un <code>&lt;div&gt;</code> non fermé, une image sans <code>alt</code>, un fichier manquant) sont listés au-dessus du code - cliquez sur l’un d’eux pour y aller.',
        '<b>My documents</b> (the folder button at the top left) lists every document kept in this browser.':
            '<b>Mes documents</b> (le bouton dossier en haut à gauche) liste tous les documents conservés dans ce navigateur.',
        '<b>Export</b> makes an HTML file, one HTML file with the files inside, a ZIP, a PDF (via the print dialog) or plain text. <b>Download .html</b> saves the code.':
            '<b>Exporter</b> crée un fichier HTML, un fichier HTML avec les fichiers inclus, un ZIP, un PDF (via la boîte de dialogue d’impression) ou du texte brut. <b>Télécharger le .html</b> enregistre le code.',
        'The preview shows HTML and CSS as the browser does, but scripts and <code>on…</code> attributes never run and links do not navigate - so any page is safe to open.':
            'L’aperçu affiche le HTML et le CSS comme le navigateur, mais les scripts et les attributs <code>on…</code> ne s’exécutent jamais et les liens ne naviguent pas - toute page peut donc être ouverte sans risque.',
        'Comment lines in or out (<code>&lt;!-- --&gt;</code>)': 'Commenter / décommenter des lignes (<code>&lt;!-- --&gt;</code>)',
        'Typing <code>&gt;</code> at the end of a start tag adds its end tag, and <kbd>Enter</kbd> between the two indents the new line. Typing <code>&lt;/</code> closes the element that is open.':
            'Taper <code>&gt;</code> à la fin d’une balise d’ouverture ajoute sa balise de fermeture, et <kbd>Entrée</kbd> entre les deux indente la nouvelle ligne. Taper <code>&lt;/</code> ferme l’élément ouvert.',
    },

    patterns: [
        /* ---------- Problems with their exact place (CSS, JavaScript, raw HTML, Markdown) ---------- */
        ["^The tag <(\\S+) is not ended with > before the next < - add >$", "La balise <$1 n’est pas terminée par > avant le prochain < - ajoutez >"],
        ["^The quote of (\\S+)=([\"\\'])… is never closed - add ([\"\\']) after the value$", "Le guillemet de $1=$2… n’est jamais fermé - ajoutez $3 après la valeur"],
        ["^Text right after the closing quote of (\\S+) - add a space before the next attribute or remove a quote$", "Du texte suit directement le guillemet fermant de $1 - ajoutez une espace avant l’attribut suivant ou supprimez un guillemet"],
        ["^The \\{ after \"(.*)\" is never closed - add \\}$", "L’accolade { après « $1 » n’est jamais fermée - ajoutez }"],
        ["^This ([)\\]}]) has no opening ([(\\[{])$", "Ce $1 n’a pas de $2 ouvrant"],
        ["^The ([(\\[{]|\\$\\{) is never closed - add ([)\\]}])$", "Le $1 n’est jamais fermé - ajoutez $2"],
        ["^\"(.*)\" stands outside a rule - put it inside a selector \\{ … \\}$", "« $1 » se trouve hors d’une règle - placez-le dans un sélecteur { … }"],
        ["^The : is missing in \"(.*)\" - write property: value$", "Il manque le : dans « $1 » - écrivez property: value"],
        ["^(\\S+) has no value - add a value or remove it$", "$1 n’a pas de valeur - ajoutez une valeur ou supprimez la propriété"],
        ["^The ; is missing before (\\S+) - end each declaration with ;$", "Il manque le ; avant $1 - terminez chaque déclaration par ;"],
        ["^Unknown CSS property (\\S+) - check its spelling$", "Propriété CSS inconnue $1 - vérifiez son orthographe"],
        ["^\"(.*)\" is not a valid value for (\\S+)$", "« $1 » n’est pas une valeur valide pour $2"],
        ["^(\\S+) is declared twice - rename one of them$", "$1 est déclaré deux fois - renommez l’un des deux"],
        ["^(break|continue) stands outside a loop$", "$1 se trouve hors d’une boucle"],
        ["^([)\\]}]) does not match the open ([(\\[{]|\\$\\{) - close it with ([)\\]}]) first$", "$1 ne correspond pas au $2 ouvert - fermez d’abord celui-ci avec $3"],
        ["^\"(.*)\" is not expected here - check the code just before it \\(a comma, bracket or operator may be missing\\)$", "« $1 » n’est pas attendu ici - vérifiez le code juste avant (il manque peut-être une virgule, une parenthèse ou un opérateur)"],
        /* ---------- Status lines ---------- */
        ['^(\\d+) lines · ([\\d.]+ K?B)$', (m, l, kb) => `${l} ${getPlural(l, 'ligne', 'lignes')} · ${formatSize(kb)}`],
        ['^\\.html and (\\d+) (?:file|files)$', (m, k) => `.html et ${k} ${getPlural(k, 'fichier', 'fichiers')}`],
        ['^([\\d,]+) bytes$', (m, b) => `${formatThousands(b)} octets`],
        ['^\\d{1,3}(?:,\\d{3})+$', m => formatThousands(m)],

        /* Problems above the code */
        ['^(\\d+) (?:error|errors)$', (m, k) => `${k} ${getPlural(k, 'erreur', 'erreurs')}`],
        ['^· (\\d+) (?:note|notes)$', (m, k) => `· ${k} ${getPlural(k, 'remarque', 'remarques')}`],
        ['^(\\d+) (?:note|notes)$', (m, k) => `${k} ${getPlural(k, 'remarque', 'remarques')}`],
        ['^The preview failed: (.*)$', 'L’aperçu a échoué : $1'],
        ['^The tag <(\\S+) is never closed with >$', 'La balise <$1 n’est jamais fermée par >'],
        ['^<(\\S+)> is obsolete - use CSS or a current element instead$', '<$1> est obsolète - utilisez plutôt du CSS ou un élément actuel'],
        ['^Unknown element <(\\S+)>$', 'Élément inconnu <$1>'],
        ['^The attribute (\\S+) is given twice in <(\\S+)> - the browser uses the first one$', 'L’attribut $1 figure deux fois dans <$2> - le navigateur utilise le premier'],
        ['^The id "(.*)" is used twice$', 'L’id « $1 » est utilisé deux fois'],
        ['^<(\\S+)\\/> - in HTML only void elements \\(like <br>\\) close themselves; add <\\/(\\S+)>$', '<$1/> - en HTML, seuls les éléments vides (comme <br>) se ferment d’eux-mêmes ; ajoutez </$2>'],
        ['^<(\\S+)> is never closed - add <\\/(\\S+)>$', '<$1> n’est jamais fermé - ajoutez </$2>'],
        ['^<\\/(\\S+)> - <(\\S+)> has no end tag$', '</$1> - <$2> n’a pas de balise de fermeture'],
        ['^<\\/(\\S+)> without an opening <(\\S+)>$', '</$1> sans <$2> d’ouverture'],
        ['^<(\\S+)> is not closed before <\\/(\\S+)> - add <\\/(\\S+)> first$', '<$1> n’est pas fermé avant </$2> - ajoutez d’abord </$3>'],
        ['^The file "(.+)" is missing - add it in the Files tab \\(or drop it into the editor\\)$', 'Le fichier « $1 » manque - ajoutez-le dans l’onglet Fichiers (ou déposez-le dans l’éditeur)'],

        /* ---------- Insert tab ---------- */
        ['^Insert (&[#\\w]+;)$', 'Insérer $1'],

        /* ---------- Files tab ---------- */
        ['^(\\d+) (?:file|files) · (.+)$', (m, k, s) => `${k} ${getPlural(k, 'fichier', 'fichiers')} · ${formatSize(s)}`],
        ['^Files belong to “(.*)” and stay in your browser\\. Drop or paste pictures, stylesheets or fonts anywhere in the editor, or add them here; the code uses them by their name, e\\.g\\.$',
            'Les fichiers appartiennent à « $1 » et restent dans votre navigateur. Déposez ou collez des images, des feuilles de style ou des polices n’importe où dans l’éditeur, ou ajoutez-les ici ; le code les utilise par leur nom, p. ex.'],
        ['^Choose the file for (.+)$', 'Choisir le fichier pour $1'],
        ['^Insert (.+) at the cursor$', 'Insérer $1 au curseur'],
        ['^used (\\d+)×$', 'utilisé $1×'],
        ['^(.* · )?not used yet$', (m, a) => `${a || ''}pas encore utilisé`],

        /* ---------- Top bar and My documents ---------- */
        ['^"(.+)" is open\\. My documents: open, rename, duplicate or delete your documents \\(Ctrl\\+O\\)$', '« $1 » est ouvert. Mes documents : ouvrir, renommer, dupliquer ou supprimer vos documents (Ctrl+O)'],
        ['^Start "(.+)" over\\?$', 'Recommencer « $1 » ?'],
        ['^Start "(.+)" over$', 'Recommencer « $1 »'],
        ['^(\\d+) (?:document|documents) · (.+) in this browser$', (m, k, s) => `${k} ${getPlural(k, 'document', 'documents')} · ${formatSize(s)} dans ce navigateur`],
        ['^No document named "(.*)"\\.$', 'Aucun document nommé « $1 ».'],
        ['^Open now · (.+)$', (m, s) => `Ouvert maintenant · ${formatSize(s)}`],
        ['^(just now|yesterday|\\d+ min ago|\\d+ h ago|[A-Z][a-z]{2} \\d{1,2}, \\d{4}) · (.+)$', (m, w, s) => `${formatTime(w)} · ${formatSize(s)}`],
        ['^(.+) \\(open now\\)$', '$1 (ouvert maintenant)'],
        ['^ZIP with (\\d+) (?:document|documents) downloaded$', (m, k) => `ZIP de ${k} ${getPlural(k, 'document', 'documents')} téléchargé`],

        /* ---------- AI Assistant ---------- */
        ['^Part (\\d+) of (\\d+) received$', 'Partie $1 sur $2 reçue'],
        ['^Open the other (?:link|links) from the AI too \\(still missing: part (.+)\\)\\.$',
            'Ouvrez aussi les autres liens de l’IA (il manque encore : partie $1).'],
        ['^Part (\\d+) of (\\d+) received - paste the other (?:link|links) too \\(missing: (.+)\\)$', 'Partie $1 sur $2 reçue - collez aussi les autres liens (il manque : $3)'],
        ['^The AI sends the document to (.+) with a key that only works for this session\\. What you paste into your AI is handled by its provider\\.$',
            'L’IA envoie le document à $1 avec une clé valable uniquement pour cette session. Ce que vous collez dans votre IA est traité par son fournisseur.'],
        ['^The AI sends its result to (.+) by itself, and it opens here\\. If it answers with a link, paste its answer below\\.$',
            'L’IA envoie elle-même son résultat à $1, et il s’ouvre ici. Si elle répond par un lien, collez sa réponse ci-dessous.'],
        ['^No key from (.+) - the prompt asks the AI for a link instead$', 'Pas de clé de $1 - le prompt demande plutôt un lien à l’IA'],
        ['^Prompt copied - the AI sends its result to (.+)$', 'Prompt copié - l’IA envoie son résultat à $1'],

        /* ---------- Messages with names ---------- */
        ['^"(.+)" is now "(.+)"$', '« $1 » s’appelle maintenant « $2 »'],
        ['^Remove "(.+)"\\?$', 'Retirer « $1 » ?'],
        ['^"(.+)" now has the new content$', '« $1 » a maintenant le nouveau contenu'],
        ['^File "(.+)" added to "(.+)"$', 'Fichier « $1 » ajouté à « $2 »'],
        ['^"(.+)" is linked already$', '« $1 » est déjà lié'],
        ['^"(.+)" is linked$', '« $1 » est lié'],
        ['^"(.+)" is empty now - "Undo" brings it back$', '« $1 » est maintenant vide - « Annuler » le rétablit'],
        ['^"(.+)" opened$', '« $1 » ouvert'],
        ['^New document "(.+)" - your other documents are under "My documents"$', 'Nouveau document « $1 » - vos autres documents se trouvent sous « Mes documents »'],
        ['^New document "(.+)" from the AI - your other documents are unchanged$', 'Nouveau document « $1 » de l’IA - vos autres documents sont inchangés'],
        ['^Opened "(.+)" - it is now in "My documents"$', '« $1 » ouvert - il se trouve maintenant dans « Mes documents »'],
        ['^Opened "(.+)" with (\\d+) (?:file|files)$', (m, f, k) => `« ${f} » ouvert avec ${k} ${getPlural(k, 'fichier', 'fichiers')}`],
        ['^"(.+)" could not be opened: (.*)$', (m, f, why) => `« ${f} » n’a pas pu être ouvert : ${ZIP[why] || why}`],
        ['^Document received - the editor found (\\d+) (?:problem|problems), see above the code$', (m, k) => `Document reçu - l’éditeur a trouvé ${k} ${getPlural(k, 'problème', 'problèmes')}, voir au-dessus du code`],
        ['^"(.+)" changed by the AI - "Undo" takes it back$', '« $1 » modifié par l’IA - « Annuler » l’annule'],
        ['^"(.+)" duplicated$', '« $1 » dupliqué'],
        ['^Delete "(.+)"\\?$', 'Supprimer « $1 » ?'],
        ['^"(.+)" deleted$', '« $1 » supprimé'],
        /* last: "Open <name>" on a card in My documents */
        ['^Open (.+)$', 'Ouvrir $1'],
    ],
};
