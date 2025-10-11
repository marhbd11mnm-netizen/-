import { Grade, QuizQuestion } from './types';

export const GRADES: Grade[] = [
    // 1st Grade Primary
    {
        id: 'grade-primary-1',
        title: 'الصف الأول الابتدائي',
        description: 'منهج الصف الأول الابتدائي لتعليم أساسيات القراءة والكتابة والحساب.',
        paths: [
            {
                id: 'path-p1-arabic-full',
                title: 'منصة عبد المنعم التعليمية',
                description: 'دروس تأسيسية في اللغة العربية للصف الأول الابتدائي.',
                videos: [
                    { id: 'dH4Hl6QPu40', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:15' },
                    { id: 'FYfMH0MA3P8', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '04:20' },
                    { id: '7iRTXkvDr5s', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '02:55' },
                    { id: 'NaYy5X3Wpeg', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:10' },
                    { id: 'PDgi0UJBy0E', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:33' },
                    { id: 'ECKLNn_yUcA', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '02:45' },
                    { id: 'KzJOlvUnWAU', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:01' },
                    { id: 'cbeBuqtCHuc', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:22' },
                    { id: 'WKYGTgsX2Wg', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:15' },
                    { id: '-XtADH00st8', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '02:58' },
                    { id: 'k4nmjCFedBw', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:41' },
                    { id: 'XBRGZra-_0k', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:05' },
                    { id: 'Kymt0nz7m5o', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:12' },
                    { id: 'Iv6Q1o5a5Ls', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:18' },
                    { id: 'gnuayjy28UI', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:25' },
                    { id: 'KM0Cc1okwIQ', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:08' },
                    { id: 'gtF6v0mEkKw', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:14' },
                    { id: 'sWnirHFLL68', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:30' },
                    { id: '9aTveKZ8rLA', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:00' },
                    { id: 'arjLRLPBt0k', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '03:21' },
                ]
            },
        ]
    },
    // Preparatory
    {
        id: 'grade-prep',
        title: 'المرحلة الإعدادية',
        description: 'قريبا سيتم اضافة جميع الصفوف الاعداديه...',
        paths: []
    },
    // 1st Year Secondary
    {
        id: 'grade-sec-1',
        title: 'الصف الأول الثانوي',
        description: 'مناهج الصف الأول الثانوي في مواد الفيزياء، الرياضيات، الدراسات، الفلسفة، اللغة العربية والعلوم المتكاملة.',
        paths: [
            {
                id: 'path-s1-physics',
                title: 'الفيزياء',
                description: 'شرح مبسط ومفصل لمنهج الفيزياء للصف الأول الثانوي.',
                videos: [
                    { id: 'UdxdObbNS7c', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'alkstUI-6Rs', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'Rj8RZS-5JOY', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '2Ga0S4Iwhdk', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'xxIzUxp_eEU', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'vY9pS5yUt5I', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'V61J3nmyPJs', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'lYpMIYDMJ3M', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'nu_UseMgPQY', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '9bK9ALmSYto', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'vlD9807zGbE', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'wtL0HmWZWoA', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                ]
            },
            {
                id: 'path-s1-math',
                title: 'الرياضيات',
                description: 'شرح مبسط ومفصل لمنهج الرياضيات للصف الأول الثانوي.',
                videos: [
                    { id: 'AuZ56FqdNds', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '7j8JiT_RtGM', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'w3GrV-Y2R1Y', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'OL-_3wCEnsY', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                ]
            },
            {
                id: 'path-s1-social',
                title: 'الدراسات الاجتماعية',
                description: 'شرح مبسط ومفصل لمنهج الدراسات الاجتماعية للصف الأول الثانوي.',
                videos: [
                    { id: 'lbs6j0FwOho', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '4b7xB-zgKf4', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '3KlcV64L1gY', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                ]
            },
            {
                id: 'path-s1-philosophy',
                title: 'الفلسفة والمنطق',
                description: 'شرح مبسط ومفصل لمنهج الفلسفة والمنطق للصف الأول الثانوي.',
                videos: [
                    { id: '5ewD7-JhjAo', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'y2E2jmY4B5I', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                ]
            },
            {
                id: 'path-s1-arabic',
                title: 'اللغة العربية',
                description: 'شرح مبسط ومفصل لمنهج اللغة العربية للصف الأول الثانوي.',
                videos: [
                    { id: 'RLVSnmhXpng', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'SRGXmCtSl4s', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'Riv3tI2Uvnk', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'IP170dDJiFw', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'Rp0IBkxAI90', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'sYtIbcqgIvE', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'oOW8nlidADo', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'nNh_Jq7mPbM', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                ]
            },
            {
                id: 'path-s1-science',
                title: 'العلوم المتكاملة',
                description: 'شرح مبسط ومفصل لمنهج العلوم المتكاملة للصف الأول الثانوي.',
                videos: [
                    { id: 'AG6oxIdXfNM', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '8vWyQMTih-I', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '0lXCz6wnlUk', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '0FX0w2VUfNY', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'seuTEY0MUR0', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                ]
            },
        ]
    },
    // 2nd Year Secondary
    {
        id: 'grade-sec-2',
        title: 'الصف الثاني الثانوي',
        description: 'منهج الصف الثاني الثانوي في مادة الفيزياء.',
        paths: [
            {
                id: 'path-s2-physics',
                title: 'الفيزياء',
                description: 'شرح مبسط ومفصل لمنهج الفيزياء للصف الثاني الثانوي.',
                videos: [
                    { id: 'SYZOtMretQI', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'w2H61-urdu0', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'psRyCUKTgD8', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 's83n9fL7FWE', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'gBIOWyOzmk4', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'fqhwbMpxxDg', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'hKhLCGEPass', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '9cxDxJ-lel0', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'R-Eayz7g0FU', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'WtVPoOxIT0o', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                ]
            }
        ]
    },
    // 3rd Year Secondary
    {
        id: 'grade-sec-3',
        title: 'الصف الثالث الثانوي',
        description: 'مراجعات نهائية ومكثفة لطلاب الثانوية العامة لضمان أعلى الدرجات.',
        paths: [
            {
                id: 'path-s3-physics',
                title: 'الفيزياء',
                description: 'شرح قوانين الفيزياء الحديثة والكلاسيكية مع حل مسائل امتحانات السنوات السابقة.',
                videos: [
                    { id: 'OcYJJmda9Bc', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '408Q1oT7fyc', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'hZLKpi1Oqcc', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '1NhtgLRECGI', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '8Ha1l5BNwuA', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'mb_oNRA1qOc', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '2SdLB5UN4so', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '2qyfiYajHCs', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                ],
            },
            {
                id: 'path-s3-arabic',
                title: 'اللغة العربية',
                description: 'شرح مبسط ومفصل لمنهج اللغة العربية للصف الثالث الثانوي.',
                videos: [
                    { id: 'nNh_Jq7mPbM', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'CNZqe-_3WSM', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'Ny8uI3mBpZs', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'MAZVKjydHhs', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'k4FSf69RY1Y', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '9N1a8VAjlzk', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: '95M6S2HVRTQ', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'orhqElZactA', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                ]
            }
        ]
    },
     // Quran
    {
        id: 'grade-quran',
        title: 'تحفيظ القرآن الكريم',
        description: 'برنامج متكامل لتحفيظ وتجويد القرآن الكريم.',
        paths: [
            {
                id: 'path-quran-main',
                title: 'تحفيظ القرآن الكريم للأطفال',
                description: 'تحفيظ وتفسير سور القرآن بطريقة مبسطة للأطفال.',
                videos: [
                    { id: 'KM0Cc1okwIQ', title: 'سورة الفاتحة', creator: 'المصحف المعلم', channelUrl: '#', duration: '03:08' },
                    { id: 'nknuYqQ_FbY', title: 'سورة الناس', creator: 'المصحف المعلم', channelUrl: '#', duration: '01:15' },
                    { id: 'mgnhn8LORb0', title: 'سورة الفلق', creator: 'المصحف المعلم', channelUrl: '#', duration: '01:20' },
                    { id: 'S47GeHHFNEw', title: 'سورة الإخلاص', creator: 'المصحف المعلم', channelUrl: '#', duration: '01:10' },
                    { id: 'hMvaybM39gE', title: 'سورة المسد', creator: 'المصحف المعلم', channelUrl: '#', duration: '01:25' },
                ]
            }
        ]
    },
    // Motivation
    {
        id: 'grade-motivation',
        title: 'تحفيز الطلاب',
        description: 'جرعة من التحفيز والدعم النفسي لمساعدتك على تحقيق أهدافك.',
        paths: [
            {
                id: 'path-motivation-main',
                title: 'تحفيز الطلاب',
                description: 'فيديوهات ملهمة لرفع المعنويات وشحذ الهمم.',
                videos: [
                    { id: 'UuStwCzzcD8', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '05:00' },
                    { id: '4pVG5dmM3Ac', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '05:00' },
                    { id: 'B3KdyKS11Rs', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '05:00' },
                    { id: 'DDTC5r_YNO8', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '05:00' },
                    { id: 'IjbVtEx_F8o', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '01:00' },
                    { id: 'O0r4ZO3Z_70', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '05:00' },
                ]
            }
        ]
    },
    // Extra Courses
    {
        id: 'grade-extra',
        title: 'الكورسات الإضافية',
        description: 'كورسات لتنمية المهارات في مجالات متنوعة.',
        paths: [
            {
                id: 'path-extra-english',
                title: 'كورس تعلم اللغة الإنجليزية',
                description: 'كورس تأسيس اللغة الإنجليزية من البداية وحتى الاحتراف.',
                videos: [
                    { id: 'mP1viG7l3bA', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'm-5hOKIcQ8I', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                    { id: 'INGlvMm9Gp8', title: 'منصة عبد المنعم التعليمية', creator: 'أ. عبد المنعم محمد عماره', channelUrl: '#', duration: '10:00' },
                ],
                isPremium: true,
            }
        ]
    }
];

export const SAMPLE_QUIZ: QuizQuestion[] = [
    {
        question: 'ما هي عاصمة مصر؟',
        options: ['القاهرة', 'الإسكندرية', 'الجيزة', 'الأقصر'],
        correctAnswer: 'القاهرة',
        explanation: 'القاهرة هي عاصمة جمهورية مصر العربية وأكبر مدنها، وتُعرف بتاريخها العريق.',
        timestamp: 30,
    },
    {
        question: 'كم عدد ألوان قوس قزح؟',
        options: ['5', '6', '7', '8'],
        correctAnswer: '7',
        explanation: 'يتكون قوس قزح من سبعة ألوان وهي بالترتيب: الأحمر، البرتقالي، الأصفر، الأخضر، الأزرق، النيلي، والبنفسجي.',
        timestamp: 65,
    },
    {
        question: 'من هو أول رائد فضاء مشى على سطح القمر؟',
        options: ['باز ألدرن', 'يوري جاجارين', 'مايكل كولينز', 'نيل أرمسترونج'],
        correctAnswer: 'نيل أرمسترونج',
        explanation: 'نيل أرمسترونج، رائد الفضاء الأمريكي، هو أول إنسان يمشي على سطح القمر في 20 يوليو 1969 خلال مهمة أبولو 11.',
        timestamp: 123,
    }
];