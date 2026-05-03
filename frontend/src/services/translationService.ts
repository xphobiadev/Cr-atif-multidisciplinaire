import prisma from "@/lib/prisma";

export const translationService = {
    async getTranslations(lang: string) {
        const rows = await prisma.translation.findMany({
            where: { lang },
        });
        const map: Record<string, string> = {};
        rows.forEach((r) => {
            map[r.key] = r.value;
        });
        return map;
    },

    async upsert(key: string, lang: string, value: string) {
        return prisma.translation.upsert({
            where: { key_lang: { key, lang } },
            update: { value },
            create: { key, lang, value },
        });
    },

    async delete(id: string) {
        return prisma.translation.delete({ where: { id } });
    },
};
