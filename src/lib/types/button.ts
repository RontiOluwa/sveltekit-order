import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

export interface Button {
    text?: string;
    color?: string;
    dynamic_class?: string;
    icon?: IconDefinition;
    width?: string;
    rounded?: string;
    bg?: string;
}
