import { EDITEUR } from "@/domaine/textes-publics";
import type { PagesPubliques } from "../fr";

type Juridique = PagesPubliques["juridique"];

const CONTACT = "contact@onceuponaclassroom.com";
const SITE = "onceuponaclassroom.com";
// « entrepreneur individuel » suit le nom dans EDITEUR.nom : il s’explique ici
const EDITEUR_NOM = EDITEUR.nom.replace(", entrepreneur individuel", ", a sole trader under French law (“entrepreneur individuel”)");
const TVA = `VAT not applicable, article 293 B of the French General Tax Code (“${EDITEUR.tva}”)`;
const SUPPORT = "Once Upon a Classroom is made by a teacher with a class of his own: a reply may take a few days.";
const MAJ = "21 October 2026";

const conditions: Juridique["conditions"] = {
  titre: "Terms of use",
  chapeau: "What you can expect from Once Upon a Classroom, and what the tool expects from you.",
  misAJour: "8 November 2026",
  misAJourSiLivrePayant: "4 December 2026",
  misAJourSiMarchand: "29 November 2026",
  sections: [
    {
      titre: "The service",
      paragraphes: [
        "Once Upon a Classroom is an online tool for writing a book, alone or with a class: preparing the story, getting pupils to write, reviewing, laying out the book, printing it and sharing it.",
        `It is published and sold by ${EDITEUR_NOM}, ${EDITEUR.adresse}, SIRET ${EDITEUR.siret}; contact details are in the legal notice.`,
      ],
      siLivreGratuit: [
        "The tool is free, with no limit on scenes or images. Optional artificial intelligence tools are used with stars: a new account comes with some to try them, and top-ups of stars can be bought.",
        "The publisher may later add an optional paid plan for new books.",
      ],
      siLivrePayant: [
        "The tool is free up to 40 scenes and 10 images per book. A book pass, paid once for a book, lifts these limits for that book and comes with stars. Optional artificial intelligence tools are used with stars: a new account comes with some to try them, and top-ups of stars can be bought.",
      ],
    },
    {
      titre: "Your account",
      paragraphes: [
        "The account belongs to an adult, teacher or author. You keep its password to yourself; what is done with your account is considered to be done by you.",
        "Pupils have no account: they enter the class that you open on a computer, with a code that you give them.",
      ],
    },
    {
      titre: "Your content",
      paragraphes: [
        "The texts, images and books remain the property of their authors. You only give the publisher the right to keep them, display them and lay them out for you, for as long as your account exists.",
        "You are responsible for what you and your pupils put into it. Before offering a book to the site’s library, have the pupils’ parents or carers sign the consent slip: a template is provided in Help.",
      ],
    },
    {
      titre: "What is forbidden",
      paragraphes: [
        "– content that is unlawful, hateful, violent or pornographic, or that infringes the privacy or rights of others;",
        "– sensitive data about pupils (health, religion, family situation…): the tool doesn’t need it;",
        "– any attempt to enter someone else’s account or class, or to disrupt the service.",
      ],
    },
    {
      titre: "Reporting and removing a book",
      paragraphes: [
        "A book in the library can be reported through “Report this book”, on its page: the reason, the section if known, a message and an address for the reply. The sender receives an acknowledgement; the book stays published until the publisher has decided.",
        `For any other shared book, write to ${CONTACT}, with its link.`,
        "The publisher can remove a reported book: it can no longer be read, and the adult who shared or offered it receives the reason by email. Their project doesn’t change.",
      ],
    },
    {
      titre: "The site’s library",
      paragraphes: [
        "A finished book can be offered to the site’s library, where everyone can read it, without an account. The publisher reviews it before publishing it, with the help of artificial intelligence, and can refuse it, saying why.",
        "By offering a book, you allow the publisher to display it publicly and free of charge for as long as it is in the library. You certify that you have the written permission of the parents or carers of each pupil whose text or drawing appears in it or, for your own book, that you are its author and hold the rights to its images.",
        "You can remove it from the library at any time; so can the publisher, telling you why.",
      ],
    },
    {
      titre: "The artificial intelligence tools",
      paragraphes: [
        "The tools suggest; you decide. What they write can be wrong: read it before you keep it. They can all be turned off in “My account”.",
        "What they receive goes to their providers, Anthropic and OpenAI, in the United States; never a pupil’s first name or surname. The list is on the “Privacy” page. Each tool uses stars depending on what it costs; a request that fails uses none.",
        "An image created by the AI that shows no character, only a place or a setting, may join the image library, where any registered teacher can choose it for their projects. The publisher reviews each image before publishing it. You can refuse this in “My account”. A published image stays in the library, even if you delete your account; write to the creator to have it removed.",
      ],
    },
    {
      titre: "Payment",
      paragraphes: [
        `Prices are in euros, without VAT: ${TVA}.`,
        "Payment is made by card, on Stripe’s payment page; the publisher never sees the card number. An invoice is sent for each payment.",
        "The pass and the stars give immediate access: by paying, you ask for this immediate access and give up your right of withdrawal, which the payment page asks you to confirm.",
        "The pass is valid for the book it is bought for, for as long as the account exists; it doesn’t expire and doesn’t renew.",
      ],
      siMarchand: [
        "In some countries outside the European Union, the sale is made by Link, a Stripe service, under its own terms: it deals with the country’s tax, sends the invoice and may show the price in your currency. The payment page says so.",
      ],
    },
    {
      titre: "Availability",
      paragraphes: [
        "The publisher does its best to keep the tool working and to make sure nothing is lost: the database and the images are backed up every night. It cannot promise that there will never be an outage. Print or save the PDF of your finished books.",
      ],
    },
    {
      titre: "Deleting your account",
      paragraphes: [
        "You can delete your account at any time in “My account”: everything in it is erased straight away, and its shared books can no longer be read.",
        "An account nobody has signed in to for five years receives an email; if nobody signs in within thirty days, it is deleted in the same way.",
      ],
    },
    {
      titre: "Applicable law and contact",
      paragraphes: [
        "These terms are governed by French law. They may change; the date of the latest update is at the top of this page.",
        `For any question: ${CONTACT}. ${SUPPORT}`,
      ],
    },
  ],
};

const confidentialite: Juridique["confidentialite"] = {
  titre: "Privacy",
  chapeau: "What is kept, where, for how long, what goes to the AI, and how to delete everything.",
  misAJour: "29 November 2026",
  sections: [
    {
      titre: "Who does what",
      paragraphes: [
        `The site is published by ${EDITEUR_NOM} (${CONTACT}).`,
        "When a teacher uses the tool with their class, the controller of their pupils’ data is the school, or the authority it answers to; the publisher acts on its behalf, as a processor. A standard data processing agreement can be downloaded from the help page, for any school that asks for one.",
      ],
    },
    {
      titre: "What is kept",
      paragraphes: [
        "– for the adult: their email address, the name they show to pupils, their settings;",
        "– for a class: its name and year, each pupil’s first name and, if given, surname; the pupils’ codes and the class password, encrypted;",
        "– the stories: texts, prompts, the teacher’s comments, imported or created images, books laid out and shared;",
        "– a log of the calls to the AI tools, without their content: the date, the tool, its cost;",
        "– a log of dictations: the date and length of each, but neither the audio nor the text;",
        "– for a purchase: what was bought, its amount, its date and the buyer’s country; the payment itself takes place at Stripe, which keeps the card details;",
        "– for a report about a book in the library: the reason, the message and the email address of the sender, in order to reply.",
      ],
    },
    {
      titre: "Where",
      paragraphes: [
        "– Vercel (the site and its visitor statistics) and Supabase (the database and the images), in Europe, in Paris;",
        "– Amazon Web Services, in Paris: the nightly backup and the sending of emails;",
        "– Anthropic and OpenAI, in the United States: the AI tools, only when the adult uses one;",
        "– ElevenLabs, in the United States: dictation, only when the adult dictates; the audio is sent to be transcribed, and the tool doesn’t keep it;",
        "– Stripe: payment, only when the adult buys.",
      ],
      siMarchand: ["– Link, a Stripe service: the sale and its invoice, in some countries outside the European Union."],
    },
    {
      titre: "What goes to the AI",
      paragraphes: [
        "Only when the adult uses a tool, and only what it needs:",
        "– correction: the paragraphs of the scene, its prompt, the names of the story’s characters and objects;",
        "– prompts, ideas for choices, preparation, parts and chapters, titles: what the adult wrote to prepare the story, and the titles and prompts of the scenes;",
        "– writing an empty scene: its prompt, its title and the end of the scenes that lead to it;",
        "– images: the idea for the illustration, the text of the scene, the chosen style, the description and portrait of the characters;",
        "– the cover: what it shows, the style, the portraits of the characters named, and the texts the adult ticks to be written on it, including the class line if ticked;",
        "– the image library: the thumbnail of an image accepted by the publisher, to work out its keywords;",
        "– the book library: the presentation of a book that has been offered, from the preparation and its beginning; then, for the publisher, the whole book that has been offered, its texts and images, including the cover with the texts asked for it, without the authors’ page or the line on the title page.",
        "Never sent: a pupil’s first name or surname, the class, the school, the adult’s name (except what they tick for their cover), comments, praise, codes. Pupils have no access to any AI tool.",
        "The text of a scene sent for correction may contain a classmate’s first name, if the pupil wrote it in their story: the teacher sees it before using the tool.",
        "These providers do not use what they receive in this way to train their models, according to the terms of use of their API, and keep it only for as long as it takes to check for abuse.",
      ],
    },
    {
      titre: "For how long",
      paragraphes: [
        "Everything is kept for as long as the account exists, and nothing is erased automatically, except an account nobody has signed in to for five years: it receives an email, then is deleted thirty days later if nobody has signed in.",
        "Nightly backups are kept for ninety days, then erased automatically.",
      ],
    },
    {
      titre: "Visitor statistics, without advertising",
      paragraphes: [
        "On the home page, the library, the help page, these texts and the adult’s sign-in pages, Vercel counts page views and display speed, without cookies and without recognising a visitor from one day to the next. It also counts, without name or address, the accounts and projects created, and purchases.",
        "Nothing is measured in the pupils’ area, in the adult’s tool or in books read online. No advertising, no reselling of data.",
      ],
    },
    {
      titre: "Cookies",
      paragraphes: [
        "The site only sets necessary cookies, without asking for consent:",
        "– the adult’s sign-in;",
        "– on a classroom computer, the open class, and the count of wrong codes, which prevents guessing;",
        "– the help screens already seen.",
        "The browser also keeps, without cookies and without sending anything, where a reader has got to in a book and a few display settings.",
        "In the library, so that a reader gives a book only one heart and can take it back, their browser keeps a random identifier, which says nothing about them; the site keeps only a hash of it, with a hash of the network address, which is used only to limit the hearts from one address in a day.",
      ],
    },
    {
      titre: "Deleting, and your rights",
      paragraphes: [
        "The adult deletes a scene or a chapter (bin, then “Delete for good”), a past class and its pupils, or their whole account, from within the tool, without asking anyone.",
        `To exercise your rights of access, rectification or erasure, or for any question: ${CONTACT}. You can also complain to the CNIL, the French data protection authority (cnil.fr), or to the authority in your country.`,
      ],
    },
  ],
};

const mentions: Juridique["mentions"] = {
  titre: "Legal notice",
  chapeau: "Who publishes this site, and who hosts it.",
  misAJour: MAJ,
  sections: [
    {
      titre: "Publisher",
      paragraphes: [
        `The site ${SITE} (${EDITEUR.site} in French) is published by ${EDITEUR_NOM}, who is its publication director.`,
        `Address: ${EDITEUR.adresse}. SIRET: ${EDITEUR.siret}. ${TVA}.`,
        `Contact: ${CONTACT}, telephone ${EDITEUR.telephone}.`,
      ],
    },
    {
      titre: "Hosting",
      paragraphes: [
        "The site is hosted by Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, United States (vercel.com), in its Paris region.",
        "The database and the images are hosted by Supabase Inc. (supabase.com), in its Paris region.",
      ],
    },
    {
      titre: "Trade marks and acknowledgements",
      paragraphes: ["The “Paths” view uses the React Flow library (reactflow.dev), under the MIT licence."],
    },
  ],
};

const modeles: Juridique["modeles"] = [
  {
    cle: "information-des-familles",
    nom: "Information for families",
    pour: "To give to families at the start of the project: what the tool is, what is kept, what goes to the AI.",
    document: {
      titre: "Information for families",
      chapeau: "The class is writing a book with the tool Once Upon a Classroom",
      misAJour: MAJ,
      sections: [
        {
          titre: "The tool",
          paragraphes: [
            "Once Upon a Classroom is a website where the class writes a book together: the teacher prepares the story, each pupil writes some scenes, the class reviews, then the book is printed and, with your permission, shared.",
            "Pupils have no account and no email address: they enter the class opened on a school computer by choosing their first name and typing a four-digit code.",
          ],
        },
        {
          titre: "What is kept",
          paragraphes: [
            "Your child’s first name (and surname, if the teacher adds it to tell apart two children with the same first name), their encrypted code, and the texts they write. Nothing else: no date of birth, no address, no photo.",
            "The data is hosted in Europe, in Paris. It is kept for as long as the teacher keeps the class, and the teacher can delete it at any time.",
          ],
        },
        {
          titre: "Artificial intelligence",
          paragraphes: [
            "The teacher can use artificial intelligence for help, for example to correct a text or suggest an illustration. Pupils don’t use it. What is sent to it never contains a pupil’s first name or surname.",
          ],
        },
        {
          titre: "Your rights",
          paragraphes: [
            `For any question, or to ask for access to your child’s data or for its deletion, contact the teacher or the school. The “Privacy” page of the site ${SITE} gives all the details.`,
          ],
        },
      ],
    },
  },
  {
    cle: "contrat-de-sous-traitance",
    nom: "Standard data processing agreement",
    pour: "For any school, trust or local authority that asks for one: the publisher’s commitments on pupils’ data.",
    document: {
      titre: "Personal data processing agreement (template)",
      chapeau: "Article 28 of the General Data Protection Regulation",
      misAJour: MAJ,
      sections: [
        {
          titre: "The parties",
          paragraphes: [
            "The data controller: ……………………………………………… (the school, or the authority it answers to), represented by ………………………………, hereinafter “the controller”.",
            `The processor: ${EDITEUR_NOM}, ${EDITEUR.adresse}, SIRET ${EDITEUR.siret}, publisher of the site ${SITE}, ${CONTACT}, hereinafter “the publisher”.`,
          ],
        },
        {
          titre: "Purpose",
          paragraphes: [
            "The publisher provides the tool Once Upon a Classroom, which lets a teacher get their class to write a book. It processes on behalf of the controller the pupils’ data that the teacher enters into it, solely for as long as the tool is used.",
          ],
        },
        {
          titre: "Data and data subjects",
          paragraphes: [
            "Pupils: first name, optional surname, encrypted access code, texts written. Teacher: email address, displayed name. No sensitive data is asked for.",
          ],
        },
        {
          titre: "The publisher’s commitments",
          paragraphes: [
            "– to process the data only in order to provide the tool, on the teacher’s instructions;",
            "– to keep the data confidential; only the publisher has access to it, for maintenance;",
            "– to host it in Europe, in Paris (Supabase, Vercel, Amazon Web Services); never to send a pupil’s first name or surname to the AI tools (Anthropic, OpenAI, in the United States), which are used at the teacher’s request; to send the dictation service (ElevenLabs, in the United States) only the audio that the teacher records when dictating, without keeping it;",
            "– to protect access: encrypted codes and passwords, encrypted connections, a backup every night, kept for ninety days;",
            "– to help the controller respond to requests from people exercising their rights;",
            "– to notify the controller without undue delay of any data breach it becomes aware of;",
            "– to erase the data when use comes to an end: the teacher deletes it from within the tool, or the publisher does so on request;",
            "– to make available to the controller the information needed to demonstrate compliance with these obligations.",
          ],
        },
        {
          titre: "Sub-processors",
          paragraphes: [
            "Vercel (site hosting), Supabase (database and images), Amazon Web Services (backups and emails), Anthropic and OpenAI (AI tools, on request), ElevenLabs (the teacher’s dictation, on request), Stripe (payment, without pupils’ data). The publisher informs the controller of any change.",
          ],
        },
        {
          titre: "Signatures",
          paragraphes: ["Signed at ……………………, on ……………………", "For the controller:                              For the publisher:"],
        },
      ],
    },
  },
];

export const juridique: Juridique = {
  conditions,
  confidentialite,
  mentions,
  modeles,
  faitFoi: { avant: "This is a translation; ", lien: "the French version", apres: " prevails." },
  telecharger: "Download the template",
  telechargerAide: "A file that opens in Word or LibreOffice, so that you can fill it in.",
  retourAide: "Back to Help",
};
