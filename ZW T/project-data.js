// Project descriptions and image paths used by the portfolio modal.
const projectData = {
    "siza": {
        "title": "Aplikasi Web Siza – Modul Data Pemasaran",
        "client": "Hartasuci Sdn Bhd",
        "category": "Software Development",
        "overview": "A web-based application for managing marketing-related data within the SIZA platform. The project focuses on the development of the marketing data module for Hartasuci.",
        "functions": [
            "Organisation of marketing-related records",
            "Centralised access to marketing information",
            "Staff access to the SIZA platform"
        ],
        "scope": "Development of the SIZA marketing data module.",
        "image": "assets/project-screenshots/ppz-siza.png",
        "kind": "screenshot"
    },
    "lenog": {
        "title": "ERP System",
        "client": "Lenog Sdn Bhd",
        "category": "Software Development",
        "overview": "An enterprise resource planning (ERP) system designed to bring business information and day-to-day operational processes together within a centralised platform for Lenog.",
        "functions": [
            "Centralised business information",
            "Coordination of operational workflows",
            "Access to enterprise records"
        ],
        "scope": "ERP system development.",
        "image": "assets/project-screenshots/lenog-erp.png",
        "kind": "screenshot"
    },
    "rev": {
        "title": "ERP System",
        "client": "Rev Energy Sdn Bhd",
        "category": "Software Development",
        "overview": "An enterprise resource planning (ERP) system designed to support the management of business processes and operational information for Rev Energy.",
        "functions": [
            "Management of enterprise information",
            "Coordination of internal business processes",
            "Centralised operational records"
        ],
        "scope": "ERP system development.",
        "image": "assets/project-screenshots/rev-energy-erp.png",
        "kind": "screenshot"
    },
    "kensington": {
        "title": "ERP System & Client Lifecycle Management System",
        "client": "Kensington Trust Labuan Limited",
        "category": "Software Development",
        "overview": "An integrated enterprise resource planning and client lifecycle management platform for Kensington Trust Labuan Limited. It brings internal business operations and client-related information into a unified system.",
        "functions": [
            "Enterprise resource planning",
            "Client information management",
            "Support for client lifecycle processes"
        ],
        "scope": "Development of the ERP and client lifecycle management system.",
        "image": "assets/project-screenshots/kensington-unified-erp-crm.png",
        "kind": "screenshot"
    },
    "maysville": {
        "title": "Maysville ERP System",
        "client": "Maysville Sdn. Bhd",
        "category": "Software Development",
        "overview": "An enterprise resource planning (ERP) system designed to centralise business information and support the coordination of routine operational activities for Maysville.",
        "functions": [
            "Centralised business records",
            "Management of operational information",
            "Support for internal workflows"
        ],
        "scope": "Development of the Maysville ERP system.",
        "image": "assets/project-screenshots/maysville-erp.png",
        "kind": "screenshot"
    },
    "phb-dev": {
        "title": "PHB e-Procurement System",
        "client": "Pelaburan Hartanah Berhad, Petaling Jaya",
        "category": "Software Development",
        "overview": "A digital procurement platform for Pelaburan Hartanah Berhad (PHB), supporting the management of procurement activities and related information. The project includes expansion of the existing e-Procurement system.",
        "functions": [
            "Management of procurement activities",
            "Organisation of procurement records",
            "Access to procurement-related information"
        ],
        "scope": "Expansion of the PHB e-Procurement system.",
        "image": "assets/project-screenshots/phb-eprocurement.png",
        "kind": "screenshot"
    },
    "kamus": {
        "title": "Portal Kamus Dewan Perdana",
        "client": "Dewan Bahasa Dan Pustaka",
        "category": "Software Development",
        "overview": "A digital dictionary portal providing access to Kamus Dewan Perdana, a Malay-language reference published by Dewan Bahasa dan Pustaka. It enables users to consult dictionary entries and explore Malay vocabulary online.",
        "functions": [
            "Online dictionary access",
            "Search and reference of Malay words",
            "Access to lexical information"
        ],
        "scope": "Development of the Kamus Dewan Perdana portal.",
        "image": "assets/project-screenshots/dbp-kamus-dewan-perdana.jpeg",
        "kind": "screenshot"
    },
    "sah-dev": {
        "title": "Sistem DBP Sah Bahasa",
        "client": "Dewan Bahasa Dan Pustaka",
        "category": "Software Development",
        "overview": "A digital language service supporting the correct use of Bahasa Melayu through Dewan Bahasa dan Pustaka. The system provides an online channel for language-related verification services.",
        "functions": [
            "Online access to language verification services",
            "Support for correct Malay-language usage",
            "Management of language-related service information"
        ],
        "scope": "Redevelopment of the DBP Sah Bahasa system.",
        "image": "assets/project-screenshots/dbp-sah-bahasa.png",
        "kind": "screenshot"
    },
    "koguru": {
        "title": "Sistem Maklumat Koperasi",
        "client": "Koperasi Guru Terengganu",
        "category": "Software Development",
        "overview": "A cooperative information system designed to support Koperasi Guru Terengganu in managing cooperative-related information and administrative activities.",
        "functions": [
            "Organisation of cooperative records",
            "Support for cooperative administration",
            "Centralised access to cooperative information"
        ],
        "scope": "Development of the cooperative information system.",
        "image": "assets/project-screenshots/koguru.png",
        "kind": "screenshot"
    },
    "mbas": {
        "title": "Sistem Pengurusan Aduan Awam",
        "client": "Majlis Bandaraya Alor Setar",
        "category": "Software Development",
        "overview": "A public complaints management system for Majlis Bandaraya Alor Setar. It provides an online channel for the submission and management of complaints relating to municipal services.",
        "functions": [
            "Online public complaint submission",
            "Organisation and tracking of complaint records",
            "Support for municipal complaint handling"
        ],
        "scope": "Development of the public complaints management system.",
        "image": "assets/project-screenshots/mbas-i-sedar.jpeg",
        "kind": "screenshot"
    },
    "mbs-ict": {
        "title": "Sistem Pengurusan Sokongan dan Aduan ICT",
        "client": "Majlis Bandaraya Seremban",
        "category": "Software Development",
        "overview": "An ICT support and complaints management system for Majlis Bandaraya Seremban, designed to organise technical support requests and ICT-related issues in a centralised platform.",
        "functions": [
            "Submission of ICT support requests",
            "Management of ICT complaint records",
            "Support for issue tracking and resolution"
        ],
        "scope": "Development of the ICT support and complaints management system.",
        "image": "assets/project-screenshots/mbs-aduan-ict.jpeg",
        "kind": "screenshot"
    },
    "epusara-dev": {
        "title": "Sistem Pengurusan Tapak Perkuburan ePusara",
        "client": "Majlis Bandaraya Seremban",
        "category": "Software Development",
        "overview": "A cemetery management system for Majlis Bandaraya Seremban, designed to support the administration of burial sites and provide access to cemetery-related records and information.",
        "functions": [
            "Management of cemetery information",
            "Organisation of burial records",
            "Search and reference of burial-related information"
        ],
        "scope": "Development, installation, testing and commissioning of the ePusara system.",
        "image": "assets/project-screenshots/mbs-epusara.png",
        "kind": "screenshot"
    },
    "spph": {
        "title": "Sistem Penilaian dan Pengurusan Hartanah (SPPH)",
        "client": "Majlis Bandaraya Kuala Lumpur Main Contractor \" Vista Kencana\"",
        "category": "Software Development",
        "overview": "A property valuation and management system supporting municipal property administration and assessment-related information for Kuala Lumpur City Hall.",
        "functions": [
            "Property information management",
            "Support for valuation and assessment processes",
            "Organisation of property-related records"
        ],
        "scope": "Property valuation and management system project.",
        "image": "assets/project-screenshots/dbkl-spph.jpeg",
        "kind": "screenshot"
    },
    "ppz": {
        "title": "Sistem Perolehan Pengguna",
        "client": "Pusat Pungutan Zakat MAIWP",
        "category": "Software Development",
        "overview": "An electronic procurement system for Pusat Pungutan Zakat MAIWP. The platform provides a digital channel for procurement-related activities, including supplier account access and registration.",
        "functions": [
            "Supplier account registration and access",
            "Management of procurement information",
            "Support for electronic procurement processes"
        ],
        "scope": "Development of the user procurement system.",
        "image": "assets/project-screenshots/ppz-eperolehan.png",
        "kind": "screenshot"
    },
    "dbkl-maint": {
        "title": "DBKL Maintenance Support Service",
        "client": "Majlis Bandaraya Kuala Lumpur Main Contractor \" Vista Kencana\"",
        "category": "Maintenance",
        "overview": "An annual maintenance and enhancement engagement supporting the continued operation of DBKL systems. The accompanying DBKL Bayar portal illustrates an online channel for municipal payment and invoice-related services.",
        "functions": [
            "Application maintenance and technical support",
            "System enhancements",
            "Support for continued service availability"
        ],
        "scope": "Annual maintenance support service with enhancement.",
        "image": "assets/project-screenshots/dbkl-bayar.png",
        "kind": "screenshot"
    },
    "phb-maint": {
        "title": "e-Procurement System",
        "client": "Pelaburan Hartanah Berhad, Petaling Jaya",
        "category": "Maintenance",
        "overview": "A digital procurement system for PHB that supports procurement-related information and activities. The maintenance engagement focuses on keeping the existing platform operational and supported.",
        "functions": [
            "Support for procurement workflows",
            "Maintenance of the existing application",
            "Technical support and operational continuity"
        ],
        "scope": "Maintenance and support of the e-Procurement system.",
        "image": "assets/project-screenshots/phb-eprocurement.png",
        "kind": "screenshot"
    },
    "ikt": {
        "title": "iKT System",
        "client": "Koperasi Angkatan Tentera Malaysia",
        "category": "Maintenance",
        "overview": "An internal information system used by Koperasi Angkatan Tentera Malaysia. The maintenance engagement supports the ongoing operation of the cooperative’s iKT platform and its existing administrative processes.",
        "functions": [
            "Access to the cooperative’s internal platform",
            "Support for existing administrative processes",
            "Application maintenance and technical support"
        ],
        "scope": "Maintenance services for the iKT system.",
        "image": "assets/project-screenshots/koperasi-tentera-ikt.jpeg",
        "kind": "screenshot"
    },
    "phb-asset": {
        "title": "PHB Asset Management System",
        "client": "Pelaburan Hartanah Berhad, Petaling Jaya",
        "category": "Maintenance",
        "overview": "An asset management system designed to support the organisation and administration of asset-related information for PHB. The project focuses on maintaining and supporting the existing application.",
        "functions": [
            "Organisation of asset records",
            "Access to asset-related information",
            "Maintenance and support of the existing system"
        ],
        "scope": "Maintenance and support of the PHB Asset Management System.",
        "image": "assets/client-logos/updated/phb.png",
        "kind": "logo"
    },
    "akademi": {
        "title": "Portal Akademi Dewan Bahasa dan Pustaka",
        "client": "Dewan Bahasa Dan Pustaka",
        "category": "Maintenance",
        "overview": "An online portal for Akademi Dewan Bahasa dan Pustaka, providing a digital point of access to academy-related information and services. The project supports the continued operation of the portal.",
        "functions": [
            "Access to academy information and services",
            "Online user access",
            "Portal maintenance and support"
        ],
        "scope": "Maintenance of the Akademi DBP portal.",
        "image": "assets/project-screenshots/dbp-akademi.png",
        "kind": "screenshot"
    },
    "gogallery": {
        "title": "Portal GoGallery",
        "client": "Lembaga Pembangunan Seni Visual Negara",
        "category": "Maintenance",
        "overview": "A digital portal for Malaysian visual arts, bringing together artworks for sale, industry services, exhibitions, tutorials, publications and the national permanent collection. Registered artists, galleries and arts practitioners can contribute content to the platform.",
        "functions": [
            "Browse artworks for sale and the national permanent collection",
            "Access exhibitions, tutorials, publications and arts industry services",
            "Content contributions by registered artists, galleries and arts practitioners"
        ],
        "scope": "Maintenance of the GoGallery portal.",
        "image": "assets/project-screenshots/gogallery.png",
        "kind": "screenshot"
    },
    "prpm": {
        "title": "Pusat Rujukan Persuratan Melayu",
        "client": "Dewan Bahasa Dan Pustaka",
        "category": "Maintenance",
        "overview": "Pusat Rujukan Persuratan Melayu (PRPM) is an online reference platform for Malay language and literature. It provides search access to linguistic and literary reference resources from Dewan Bahasa dan Pustaka.",
        "functions": [
            "Search of Malay-language reference resources",
            "Access to dictionary and literary information",
            "Maintenance of the online reference platform"
        ],
        "scope": "Maintenance of Pusat Rujukan Persuratan Melayu.",
        "image": "assets/project-screenshots/dbp-prpm.png",
        "kind": "screenshot"
    },
    "pejabat": {
        "title": "Sistem Aplikasi Pejabat Maya",
        "client": "Dewan Bahasa Dan Pustaka",
        "category": "Maintenance",
        "overview": "An internal virtual office application for Dewan Bahasa dan Pustaka, designed to support staff access to office-related information and administrative services through a digital platform.",
        "functions": [
            "Staff access to the virtual office",
            "Support for internal administrative activities",
            "Application maintenance and technical support"
        ],
        "scope": "Maintenance of the Pejabat Maya application.",
        "image": "assets/project-screenshots/dbp-pejabat-maya.png",
        "kind": "screenshot"
    },
    "sah-maint": {
        "title": "Sistem DBP Sah Bahasa",
        "client": "Dewan Bahasa Dan Pustaka",
        "category": "Maintenance",
        "overview": "An online service supporting language verification and correct use of Bahasa Melayu. The maintenance project supports the continued availability of the DBP Sah Bahasa platform.",
        "functions": [
            "Access to language verification services",
            "Support for existing language-related processes",
            "Application maintenance and technical support"
        ],
        "scope": "Maintenance of the DBP Sah Bahasa system.",
        "image": "assets/project-screenshots/dbp-sah-bahasa.png",
        "kind": "screenshot"
    },
    "elesen": {
        "title": "Sistem eLesen",
        "client": "Majlis Bandaraya Seremban",
        "category": "Maintenance",
        "overview": "An electronic licensing system for Majlis Bandaraya Seremban, designed to support municipal licensing administration and related digital services. The project focuses on maintaining and supporting the existing application.",
        "functions": [
            "Support for municipal licensing processes",
            "Organisation of licence-related information",
            "Application maintenance and technical support"
        ],
        "scope": "Maintenance and support of the eLesen system.",
        "image": "assets/client-logos/updated/mbs.png",
        "kind": "logo"
    },
    "epusara-maint": {
        "title": "Sistem ePusara",
        "client": "Majlis Bandaraya Seremban",
        "category": "Maintenance",
        "overview": "A digital cemetery management system for Majlis Bandaraya Seremban, supporting the administration of burial sites and access to cemetery-related information. The maintenance engagement supports the continued operation of the system.",
        "functions": [
            "Cemetery and burial information management",
            "Support for record search and access",
            "System maintenance and technical support"
        ],
        "scope": "Maintenance and support of the ePusara system.",
        "image": "assets/project-screenshots/mbs-epusara.png",
        "kind": "screenshot"
    },
    "etender": {
        "title": "Sistem eTender",
        "client": "Majlis Bandaraya Petaling Jaya",
        "category": "Maintenance",
        "overview": "An electronic tender platform for Majlis Bandaraya Petaling Jaya, supporting the digital management of municipal tender-related activities and information.",
        "functions": [
            "Online access to tender-related services",
            "Support for tender information management",
            "System enhancement and maintenance"
        ],
        "scope": "Enhancement, installation, testing, training, commissioning and maintenance of the eTender system.",
        "image": "assets/project-screenshots/mbpj-etender.png",
        "kind": "screenshot"
    },
    "spp": {
        "title": "Sistem Pemasaran dan Pengedaran",
        "client": "Dewan Bahasa Dan Pustaka",
        "category": "Maintenance",
        "overview": "A marketing and distribution system for Dewan Bahasa dan Pustaka, associated with the DBP Niaga platform. It supports the organisation of publication-related marketing and distribution information.",
        "functions": [
            "Support for publication marketing and distribution",
            "Access to publication-related information",
            "Maintenance of the existing application"
        ],
        "scope": "Maintenance of the marketing and distribution system.",
        "image": "assets/project-screenshots/dbp-spp.png",
        "kind": "screenshot"
    },
    "spdm": {
        "title": "Sistem Pusat Dokumentasi Melayu Versi Kedua (SPDMV2)",
        "client": "Dewan Bahasa Dan Pustaka",
        "category": "Maintenance",
        "overview": "A digital library and documentation system for Pusat Dokumentasi Melayu at Dewan Bahasa dan Pustaka. It supports access to catalogue records and the organisation of library-related information.",
        "functions": [
            "Online public access catalogue (OPAC)",
            "Search and reference of library records",
            "Maintenance of the documentation system"
        ],
        "scope": "Maintenance of the second version of the Pusat Dokumentasi Melayu system.",
        "image": "assets/project-screenshots/dbp-spdmv2.jpeg",
        "kind": "screenshot"
    },
    "phb-sap": {
        "title": "PHB e-Procurement & SAP S/4HANA Integration",
        "client": "Pelaburan Hartanah Berhad, Petaling Jaya",
        "category": "Integration and Data Migration",
        "overview": "A system integration project connecting the PHB e-Procurement platform with SAP S/4HANA. It is intended to support the exchange of procurement-related information between the two applications.",
        "functions": [
            "Integration of e-Procurement and SAP S/4HANA",
            "Support for procurement-related data exchange",
            "Coordination of information across the connected systems"
        ],
        "scope": "Integration of the PHB e-Procurement system with SAP S/4HANA.",
        "image": "assets/client-logos/updated/phb.png",
        "kind": "logo"
    },
    "sap-ifca": {
        "title": "SAP S/4HANA & IFCA Property365 Integration",
        "client": "Pelaburan Hartanah Berhad, Petaling Jaya",
        "category": "Integration and Data Migration",
        "overview": "A system integration project connecting SAP S/4HANA with IFCA Property365 for PHB. It is intended to support information exchange between enterprise resource planning and property management platforms.",
        "functions": [
            "Integration of SAP S/4HANA and IFCA Property365",
            "Support for cross-system information exchange",
            "Coordination of enterprise and property-related information"
        ],
        "scope": "System integration services for SAP S/4HANA and IFCA Property365.",
        "image": "assets/client-logos/updated/phb.png",
        "kind": "logo"
    },
    "kpm": {
        "title": "Sistem Aplikasi Murid KPM",
        "client": "Kementerian Pendidikan Malaysia",
        "category": "Software Development",
        "overview": "A student-related application for the Ministry of Education Malaysia (KPM). The project concerns upgrading the existing application to a newer ColdFusion version to support its continued operation.",
        "functions": [
            "Support for student-related information and processes",
            "Upgrade of the ColdFusion application environment",
            "Support for continuity of the existing application"
        ],
        "scope": "Upgrade of the KPM student application to a newer ColdFusion version.",
        "image": "assets/client-logos/bahagian-teknologi-pendidikan-kem-pendidikan-malaysia.png",
        "kind": "logo"
    }
};
