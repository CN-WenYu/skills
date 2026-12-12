# Keyboard And Field Actions

Choose each field's stored value, accepted format, keyboard hint, autofill purpose and return action separately. Predict where focus goes and what actually submits. Match the action label to that behavior and provide a visible way to proceed when a keyboard omits or ignores a hint.

| Field | Input and editing | Action |
| --- | --- | --- |
| Telephone or email | Use the corresponding keyboard and autofill purpose. Allow supported international formats. Avoid unwanted capitalization or correction of identifiers. | Next moves to the next enabled field in logical order. On the last field expose the actual form action. |
| Search | Preserve editing and [suggestion selection](../selection/autocomplete.md). | Search submits the intended query once. When a suggestion owns confirmation, resolve that selection first. |
| Verification code | Keep the accepted characters as text, including leading zeros. Offer a numeric layout only for digit-only codes. | Follow the [One-Time Code Input](one-time-code-input.md) submission policy for typing, paste and autofill. |
| Message | Preserve drafts, composition, selection and multiline paste. | Match the product's send and newline policy. Keep both reachable on touch and hardware keyboards. See [AI Composer](ai-composer.md) for request options. |
| Amount | Allow the required decimal separator, precision and sign. Handle locale-specific input and paste. | Done can end editing. Make any separate payment confirmation explicit. |
| URL | Use URL entry, preserve the intended address and validate permitted destinations. | Use Go for navigation and Next or Done for editing a stored URL. |

## Platform mapping

| Platform | Input, purpose and action hints | Execution |
| --- | --- | --- |
| Web | Semantic input type, inputmode, autocomplete and enterkeyhint. Available hints include enter, done, go, next, previous, search and send. | Use native form submission where appropriate. Coordinate key handlers with the submit event to avoid duplicate work. |
| iOS | For UIKit check keyboardType, textContentType and returnKeyType. Use the corresponding SwiftUI field and submit modifiers where available. | Route the return action through the field delegate or submit handler. Check number pads that omit Return. |
| Android | Check inputType, autofill hints and imeOptions for Views, or KeyboardOptions and IME actions in Compose. | Connect the editor action to focus traversal or the same command as the visible control. Verify multiline and hardware key behavior. |

Keyboard layout suggests available keys. Validate the actual value independently, including paste and autofill. During IME composition reserve candidate selection keys for the input method. Confirming a candidate must never also send the message. Test a later deliberate submission, an invalid field, an unavailable next field and repeated activation while pending. Keep the focused input and its error visible when the keyboard changes [sheet height](../overlays/sheet-detents.md).
