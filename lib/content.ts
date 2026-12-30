import { pageContent as usersContent } from '@/app/[lang]/(audience)/users/content';
import { pageContent as influentialsContent } from '@/app/[lang]/(audience)/influentials/content';
import { pageContent as employeesContent } from '@/app/[lang]/(audience)/employees/content';
import { pageContent as investorsContent } from '@/app/[lang]/(audience)/investors/content';
import { pageContent as collaborationContent } from '@/app/[lang]/(audience)/collaboration/content';

export const langs = ['en', 'ar', 'fr'] as const;
export const slugs = ['users', 'influentials', 'employees', 'investors', 'collaboration'] as const;
export type Lang = (typeof langs)[number];
export type AudienceSlug = (typeof slugs)[number];
export type AudienceContent = [eyebrow: string, title: string, sub: string, about: string, offers: [string, string][], fields: string[], closing: string];
type Content = {
  nav: string[]; join: string; cta: string; about: string; offer: string; form: string; name: string; email: string;
  consent: string; send: string; ok: string; err: string; rights: string;
  home: { eyebrow: string; title: string; sub: string; partnerCta: string; stories: [string, string][]; mission: string; missionSub: string;
    orbit: string; press: string; report: string; read: string; reach: [string, string][]; partners: string; end: string };
  phone: { online: string; msgs: string[]; input: string; caller: string; reel: string };
  pages: AudienceContent[];
};
export const content: Record<Lang, Content> = {
en: { nav: ['Users','Influentials','Employees','Investors','Collaboration'], join: 'Join us', cta: 'Join the waitlist', about: 'About us', offer: 'What we offer', form: 'Join the waitlist', name: 'Full name', email: 'Email address', consent: 'I agree to the privacy policy', send: 'Submit', ok: 'Thank you, you are on the list.', err: 'Your request was not sent. Please try again.', rights: 'All rights reserved.',
 home: { eyebrow: 'The next orbit of connection', title: 'Talk close. Go far.', sub: 'Where the world comes to connect: conversation and video for users, creators, teams and partners.', partnerCta: 'Collaborate with us',
  stories: [['Say it your way.','Chat with the people who matter, in one calm and colorful space.'],['Face to face, anywhere.','One tap starts a video call, so distance stops deciding who is close.'],['Share your moment.','Stories and reels that turn your audience into a community.']],
  mission: 'To bring people closer, wherever they are.', missionSub: 'One space to talk, meet and build together, designed for long-term impact.', orbit: 'Choose your orbit.', press: 'ARTIC PLUS in the press', report: 'Report title', read: 'Read report',
  reach: [['National ambition','[Verified explanation of the project’s national importance]'],['International reach','[Verified explanation of the project’s international importance]']], partners: 'Our partners', end: 'Find your place in orbit.' },
 phone: { online: 'online now', msgs: ['Are you joining tonight?','Of course! 10 minutes','I saved you a spot ✨','On my way'], input: 'Message…', caller: 'Karim', reel: 'Sunset over Algiers' },
 pages: [usersContent.en, influentialsContent.en, employeesContent.en, investorsContent.en, collaborationContent.en] },
ar: { nav: ['المستخدمون','المؤثرون','الموظفون','المستثمرون','التعاون'], join: 'انضم إلينا', cta: 'انضم إلى قائمة الانتظار', about: 'من نحن', offer: 'ماذا نقدم', form: 'انضم إلى قائمة الانتظار', name: 'الاسم الكامل', email: 'البريد الإلكتروني', consent: 'أوافق على سياسة الخصوصية', send: 'إرسال', ok: 'شكرًا، تمت إضافتك إلى القائمة.', err: 'لم يتم إرسال طلبك. حاول مرة أخرى.', rights: 'جميع الحقوق محفوظة.',
 home: { eyebrow: 'المدار القادم للتواصل', title: 'حيث يلتقي العالم.', sub: 'يجمع ARTIC PLUS المحادثة والفيديو للمستخدمين وصناع المحتوى والفرق والشركاء.', partnerCta: 'تعاون معنا',
  stories: [['قلها بطريقتك.','تحدّث مع من يهمّك في مساحة هادئة وملوّنة.'],['وجهًا لوجه أينما كنت.','لمسة واحدة تبدأ مكالمة فيديو، فلا تعود المسافة تحدد القرب.'],['شارك لحظتك.','قصص ومقاطع تحوّل جمهورك إلى مجتمع.']],
  mission: 'مهمتنا: تقريب الناس أينما كانوا.', missionSub: 'مساحة واحدة للحديث واللقاء والبناء معًا، مصممة لأثر طويل الأمد.', orbit: 'اختر مدارك.', press: 'ARTIC PLUS في الصحافة', report: 'عنوان التقرير', read: 'اقرأ التقرير',
  reach: [['المستوى الوطني والرئاسي','[شرح موثق للأهمية الوطنية]'],['المستوى الدولي','[شرح موثق للأهمية الدولية]']], partners: 'شركاؤنا', end: 'اعثر على مكانك في المدار.' },
 phone: { online: 'متصلة الآن', msgs: ['ستنضم الليلة؟','أكيد! بعد 10 دقائق','حجزت لك مكانًا ✨','أنا في الطريق'], input: 'رسالة…', caller: 'كريم', reel: 'غروب الجزائر' },
 pages: [usersContent.ar, influentialsContent.ar, employeesContent.ar, investorsContent.ar, collaborationContent.ar] },
fr: { nav: ['Utilisateurs','Influenceurs','Employés','Investisseurs','Collaboration'], join: 'Rejoindre', cta: 'Liste d’attente', about: 'À propos', offer: 'Notre offre', form: 'Liste d’attente', name: 'Nom complet', email: 'Adresse e-mail', consent: 'J’accepte la politique de confidentialité', send: 'Envoyer', ok: 'Merci, vous êtes sur la liste.', err: 'Votre demande n’a pas été envoyée. Réessayez.', rights: 'Tous droits réservés.',
 home: { eyebrow: 'La prochaine orbite', title: 'Là où le monde se connecte.', sub: 'ARTIC PLUS réunit messages et vidéo pour les utilisateurs, créateurs, équipes et partenaires.', partnerCta: 'Collaborer',
  stories: [['Dites-le à votre façon.','Discutez avec ceux qui comptent, dans un espace calme et coloré.'],['Face à face, partout.','Un geste lance l’appel vidéo, et la distance ne compte plus.'],['Partagez l’instant.','Stories et reels qui font de votre audience une communauté.']],
  mission: 'Rapprocher les gens, où qu’ils soient.', missionSub: 'Un espace pour parler, se voir et construire ensemble, pensé pour durer.', orbit: 'Choisissez votre orbite.', press: 'ARTIC PLUS dans la presse', report: 'Titre du reportage', read: 'Lire le reportage',
  reach: [['Niveau national et présidentiel','[Explication vérifiée de l’importance nationale]'],['Niveau international','[Explication vérifiée de l’importance internationale]']], partners: 'Nos partenaires', end: 'Trouvez votre place en orbite.' },
 phone: { online: 'en ligne', msgs: ['Tu viens ce soir ?','Oui ! Dans 10 min','Je te garde une place ✨','J’arrive'], input: 'Message…', caller: 'Karim', reel: 'Coucher de soleil' },
 pages: [usersContent.fr, influentialsContent.fr, employeesContent.fr, investorsContent.fr, collaborationContent.fr] },
};
