
import { Toaster } from "sonner";
import { useTheme } from "@/components/theme-provider";

export default function AppToaster() {
    const { theme } = useTheme();

    return (
        <Toaster
            position="top-right"
            theme={theme === "dark" ? "dark" : "light"}
        />
    );
}