'use client';

import { BadgeCheckIcon, BookmarkIcon, PencilIcon, Trash2Icon } from 'lucide-react';

type ActionLabelProps = {
    type: 'edit' | 'delete' | 'draft' | 'publish';
};

const ActionLabel = (props: ActionLabelProps) => {
    switch (props.type) {
        case 'edit':
            return (
                <div className="flex items-center gap-1">
                    <PencilIcon /> Edit
                </div>
            );

            break;
        case 'delete':
            return (
                <div className="flex items-center gap-1">
                    <Trash2Icon /> Delete
                </div>
            );

            break;

        case 'draft':
            return (
                <div className="flex items-center gap-1">
                    <BookmarkIcon data-icon="inline-end" /> Draft
                </div>
            );

            break;

        case 'publish':
            return (
                <div className="flex items-center gap-1">
                    <BadgeCheckIcon data-icon="inline-start" /> Publish
                </div>
            );

            break;

        default:
            return (
                <div className="flex items-center gap-1">
                    <PencilIcon /> Edit
                </div>
            );

            break;
    }
};

export default ActionLabel;
