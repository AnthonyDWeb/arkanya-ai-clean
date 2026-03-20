import {getLegal} from "@/core/config/getLegal"

export function generateMentions() {

    const l = getLegal()

    return `
Mentions légales

Entreprise
Nom : ${l.companyName}
Responsable : ${l.ownerName}
Statut : ${l.legalStatus}
Adresse : ${l.address}

Contact
Email : ${l.email}
Téléphone : ${l.phone || "Non renseigné"}

Informations légales
Numéro SIRET : ${l.siret || "Non renseigné"}
RCS : ${l.rcs || "Non renseigné"}

Hébergement
Nom : ${l.hostName}
Adresse : ${l.hostAddress}
Site : ${l.hostWebsite}

Données personnelles
Responsable : ${l.dataController}
Email : ${l.dataEmail}
`
}