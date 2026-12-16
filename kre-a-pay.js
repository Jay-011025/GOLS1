/* KRE-A payment button on gols1.com.
   The button's href is the Stripe payment link. Until a real https link is in
   place, the button stays hidden and a "not open yet" note shows instead.
   KRE-A may send buyers here with ?ref=<KRE-A user id>&email=<account email>;
   both are passed to Stripe so the payment can be matched to the account. */
(function () {
  var btn = document.querySelector("[data-stripe-pay]");
  if (!btn) return;
  var closed = document.querySelector("[data-pay-closed]");
  var base = btn.getAttribute("href") || "";
  if (base.indexOf("https://") !== 0) {
    btn.style.display = "none";
    if (closed) closed.style.display = "";
    return;
  }
  try {
    var url = new URL(base);
    var q = new URLSearchParams(window.location.search);
    var ref = q.get("ref");
    if (ref && /^[A-Za-z0-9_-]{1,200}$/.test(ref)) {
      url.searchParams.set("client_reference_id", ref);
    }
    var email = q.get("email");
    if (email && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      url.searchParams.set("prefilled_email", email);
    }
    var locale = btn.getAttribute("data-locale");
    if (locale) url.searchParams.set("locale", locale);
    btn.href = url.toString();
  } catch (e) { /* keep the plain link */ }
})();
