export type User = {
    id: number;
    name: string;
    email: string;
    password: string;
    role: Role;
};

export enum Role {
    admin = 'admin',
    user = 'user',
}

export type News = {
    id: number;
    title: string;
    description: string;
    date: string;
    is_public: boolean;
    image_url: string;
};

export type Faculty = {
    id: number;
    title: string;
    description: string;
    detail_url: string;
    image_url: string;
};

export type Vision = {
    id: number;
    description: string;
    sub_description: string;
};

export type Mission = {
    id: number;
    description: string;
    sort_order: number;
    title: string;
};

export type SocialMedia = {
    id: number;
    url: string;
    name: string;
};

export type Service = {
    id: number;
    title: string;
    description: string;
    url: string;
};

export type Contact = {
    id: number;
    email: string;
    phone: string;
    address: string;
};

export type Statistic = {
    id: number;
    title: string;
    description: string;
    total: number;
};

export type HeroSection = {
    id: number;
    accreditation: string;
    total_industry_partner: number;
    total_number_of_graduate: number;
    image_url: string | null;
    title: string;
    label: string;
    description: string;
    title_label_top_image: string | null;
    description_label_top_image: string | null;
    title_label_bottom_image: string | null;
    description_label_bottom_image: string | null;
};

export type AboutSection = {
    id: number;
    title: string;
    description: string;
    founded_year: string | null;
    years_of_service: string | null;
    founder: string | null;
    campus_area: string | null;
    founder_image_url: string | null;
    video_profile_url: string | null;
    founder_label_title: string | null;
    founder_label_description: string | null;
};

export type NewsManagementState =
    | {
        action: 'create';
    }
    | {
        action: 'delete';
        news: News;
    }
    | {
        action: 'draft';
        news: News;
    }
    | {
        action: 'publish';
        news: News;
    }
    | null;

export type UserManagementState =
    | {
        action: 'create';
    }
    | {
        action: 'delete' | 'edit';
        user: User;
    }
    | null;

export type FacultyManagementState =
    | {
        action: 'create';
    }
    | {
        action: 'delete' | 'edit';
        faculty: Faculty;
    }
    | null;

export type VisionManagementState =
    | {
        action: 'create';
    }
    | {
        action: 'delete' | 'edit';
        vision: Vision;
    }
    | null;

export type MissionManagementState =
    | {
        action: 'create';
    }
    | {
        action: 'delete' | 'edit';
        mission: Mission;
    }
    | null;

export type SocialMediaManagementState =
    | {
        action: 'create';
    }
    | {
        action: 'delete' | 'edit';
        socialMedia: SocialMedia;
    }
    | null;

export type ServiceManagementState =
    | {
        action: 'create';
    }
    | {
        action: 'delete' | 'edit';
        service: Service;
    }
    | null;

export type ContactManagementState =
    | {
        action: 'create';
    }
    | {
        action: 'delete' | 'edit';
        contact: Contact;
    }
    | null;

export type StatisticManagementState =
    | {
        action: 'create';
    }
    | {
        action: 'delete' | 'edit';
        statistic: Statistic;
    }
    | null;

export type HeroSectionManagementState =
    | {
        action: 'create';
    }
    | {
        action: 'delete' | 'edit';
        heroSection: HeroSection;
    }
    | null;

export type AboutSectionManagementState =
    | {
        action: 'create';
    }
    | {
        action: 'delete' | 'edit';
        aboutSection: AboutSection;
    }
    | null;
