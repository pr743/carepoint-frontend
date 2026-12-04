import { useCallback, useEffect, useState } from "react";


export default function useSectionRoute(sectionIds, defaultSection) {
    const read = useCallback(() => {
        const hash = window.location.hash.replace("#", "");
        return sectionIds.includes(hash) ? hash : defaultSection;
    }, [sectionIds, defaultSection]);

    const [section, setSection] = useState(read);

    useEffect(() => {
        const onHashChange = () => setSection(read());
        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
    }, [read]);

    const navigate = useCallback((next) => {
        window.location.hash = next;
        window.scrollTo({ top: 0 });
    }, []);

    return [section, navigate];
}