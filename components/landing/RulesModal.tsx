import { HOUSE_RULES, SAFETY_NOTE, SITE, timeOf, type Site } from "@/lib/site";
import Modal from "./Modal";

/** "Ver reglamento completo": normas de la casa, horarios y política de cancelación (se usa en Antes de llegar y en el footer) */
export default function RulesModal({
  site,
  triggerClassName = "link py-2 text-17",
}: {
  site: Site;
  triggerClassName?: string;
}) {
  const checkin = timeOf(site.checkin);
  const checkout = timeOf(site.checkout);

  return (
    <Modal trigger="Ver reglamento completo" triggerClassName={triggerClassName} title="Reglamento de la casa">
      <div className="space-y-8">
        <div>
          <h3 className="text-21">
            Normas
          </h3>
          <ul className="mt-3">
            {HOUSE_RULES.map((rule) => (
              <li key={rule} className="border-t border-piedra/60 py-2.5">
                {rule}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-21">
            Horarios
          </h3>
          <ul className="mt-3">
            <li className="border-t border-piedra/60 py-2.5">{checkin ? `Check-in desde las ${checkin}` : site.checkin}</li>
            <li className="border-t border-piedra/60 py-2.5">{checkout ? `Check-out hasta las ${checkout}` : site.checkout}</li>
            <li className="border-t border-piedra/60 py-2.5">{site.arrival}</li>
          </ul>
        </div>

        <div>
          <h3 className="text-21">
            Política de cancelación
          </h3>
          <p className="mt-3 border-t border-piedra/60 pt-2.5">{SITE.cancellation}.</p>
        </div>

        <p className="rounded-md border border-durazno bg-durazno/40 p-4 text-roble-oscuro">
          <strong className="font-semibold">{SAFETY_NOTE.title}</strong> {SAFETY_NOTE.text}
        </p>
      </div>
    </Modal>
  );
}
