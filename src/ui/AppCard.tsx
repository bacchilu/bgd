import React from 'react';
import {Card} from 'react-bootstrap';

type AppCardProps = {
    children: React.ReactNode;
    className?: string;
    bodyClassName?: string;
};

export const AppCard: React.FC<AppCardProps> = function ({children, className = '', bodyClassName = 'p-4'}) {
    return (
        <Card className={['app-card', 'h-100', className].filter(Boolean).join(' ')}>
            <Card.Body className={bodyClassName}>{children}</Card.Body>
        </Card>
    );
};
