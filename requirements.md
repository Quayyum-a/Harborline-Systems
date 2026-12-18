# Harborline website requirements

## Cookie preferences and analytics

The website presents the existing compact, accessible cookie-preference card only when it has no saved choice. It retains the approved copy and the “Accept all”, “Reject optional” and “Customize” actions. Essential consent storage is always active. The optional Analytics category covers Google Analytics through the existing GTM container `GTM-5WZGMVH8` and Microsoft Clarity project `zuq1mxx4gv`. The UI discloses both services before the visitor opts in. No marketing category is presented unless advertising tracking is added and approved.

The site persists the visitor's choice and applies it before analytics scripts run on later visits. Accepting or selecting Analytics grants analytics storage only; advertising storage and personalization remain denied. Rejecting or withdrawing Analytics updates Google Consent Mode and Clarity consent without a page reload. Neither GTM nor Clarity may be loaded before Analytics opt-in; a saved opt-in restores consent before either script runs. Clarity's Consent API v2 receives `ad_Storage: 'denied'` and `analytics_Storage: 'granted'` before its script executes, and receives denied analytics consent when the visitor rejects or withdraws. The Clarity tag is injected at most once.

The site has no approved Privacy Policy URL. Do not invent or link to one; keep this dependency outstanding until Harborline supplies a published URL.

## Source

Microsoft's official Clarity Consent API v2 guidance: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2
