import { useLocale, useTranslations } from "next-intl"
import { Product, ProductVariant } from "@/types";

export function SubTable({ product }: { product: Product }) {

    const t = useTranslations("products");
    const locale = useLocale();
    const dir = locale === "ar" ? "rtl" : "ltr";

    return (
        <div className="p-4 rounded-md bg-background border" dir={dir}>
            <h4 className="font-semibold text-sm mb-2 text-start">{t("variantsTitle")}</h4>
            <table className="w-full text-xs border-collapse">
                <thead>
                <tr className="border-b text-muted-foreground text-start">
                    <th className="pb-1 text-start">{t("sku")}</th>
                    <th className="pb-1 text-start">{t("color")}</th>
                    <th className="pb-1 text-start">{t("size")}</th>
                    <th className="pb-1 text-start">{t("stock")}</th>
                    <th className="pb-1 text-start">{t("price")}</th>
                </tr>
                </thead>
                <tbody>
                {product.variants?.map((p: ProductVariant) => (
                    <tr key={p.id} className="border-b last:border-0 text-start">
                    <td className="py-1.5 font-mono">{p.sku}</td>
                    <td className="py-1.5">{p.color}</td>
                    <td className="py-1.5">{p.size}</td>
                    <td className="py-1.5">{p.stock}</td>
                    <td className="py-1.5">  {locale === "ar" ? `${p.price} $` : `$${p.price}`}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    )
}