"""Static rental document explanations (no AI required)."""
DOCUMENTS = {
    "schufa": {
        "document": "SCHUFA",
        "what_it_is": "A credit report issued by SCHUFA Holding AG in Germany.",
        "why_landlords_request": "To confirm the tenant has a clean payment history.",
        "who_issues": "SCHUFA Holding AG (requested online or via a banking partner).",
        "when_needed": "Usually at the application stage, after you have viewed a property.",
        "what_to_check": "Check that your name and address match, and that the report is recent (max 3 months old).",
    },
    "mieterselbstauskunft": {
        "document": "Mieterselbstauskunft",
        "what_it_is": "A self-declaration form describing your household, income and current rental situation.",
        "why_landlords_request": "To get a structured overview of the applicant.",
        "who_issues": "You fill it in; some landlords provide a template.",
        "when_needed": "At the application stage.",
        "what_to_check": "All information must be truthful and consistent with your other documents.",
    },
    "einkommensnachweis": {
        "document": "Einkommensnachweis",
        "what_it_is": "Proof of income: recent payslips, employment contract or a blocked-account statement for students.",
        "why_landlords_request": "To assess whether rent is affordable.",
        "who_issues": "Employer, bank, or the student finance body.",
        "when_needed": "At the application stage.",
        "what_to_check": "Last three payslips are usually requested; students should include a blocked-account confirmation and a scholarship or parental support letter.",
    },
    "immatrikulationsbescheinigung": {
        "document": "Immatrikulationsbescheinigung",
        "what_it_is": "Certificate of enrolment at a German university.",
        "why_landlords_request": "To confirm student status.",
        "who_issues": "Your university's student administration office.",
        "when_needed": "At the application stage for student applicants.",
        "what_to_check": "Make sure the current semester is shown.",
    },
    "mietvertrag": {
        "document": "Mietvertrag",
        "what_it_is": "The tenancy agreement between landlord and tenant.",
        "why_landlords_request": "It is the binding contract for the tenancy.",
        "who_issues": "Landlord and tenant sign it.",
        "when_needed": "Once both sides agree after viewing.",
        "what_to_check": "Read clauses about rent, deposit, notice period and permitted use carefully. Do not sign anything you do not understand.",
    },
    "wohnungsgeberbestaetigung": {
        "document": "Wohnungsgeberbestätigung",
        "what_it_is": "A confirmation from the landlord that you have moved in.",
        "why_landlords_request": "Required for your registration (Anmeldung) at the Bürgeramt.",
        "who_issues": "The landlord or the property manager.",
        "when_needed": "Immediately after moving in.",
        "what_to_check": "All fields must match the tenancy agreement and your ID.",
    },
    "buergschaft": {
        "document": "Bürgschaft",
        "what_it_is": "A surety from a third party (often a parent) covering the rent.",
        "why_landlords_request": "To reduce risk when income is low or irregular.",
        "who_issues": "The guarantor (with proof of income).",
        "when_needed": "Sometimes at the application stage for students.",
        "what_to_check": "Understand that the guarantor is legally liable if rent is unpaid.",
    },
}


def explain_document(name: str) -> dict | None:
    key = name.strip().lower().replace(" ", "_")
    return DOCUMENTS.get(key)