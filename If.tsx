interface IfProps {
    test: boolean;
    children: React.ReactNode;
}

export default function If(props: IfProps) {
    if (props.test) {
        return <>{props.children}</>;
    }
    return null;
}