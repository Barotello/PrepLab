export interface Skill {
    name: string;
    level: number;
}

export interface SkillArea {
    title: string;
    label: string;
    comment: string;
    skills: Skill[];
}
