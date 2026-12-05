import { EmptyState, CircularProgressBar } from "@wix/design-system";

export default function WidgetLoadError() {
    return (
        <EmptyState skin='section'>
            <CircularProgressBar
                skin="success"
                label="Failed to load widget"
                error
            />
        </EmptyState>
    )
}