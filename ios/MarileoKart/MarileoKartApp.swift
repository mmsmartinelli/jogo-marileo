// App iOS do Race Cities: o jogo vem guardado dentro do app (pasta "www")
// e roda numa WKWebView em tela cheia, deitado, funcionando até sem internet
// (só o modo Online com Amigos precisa de conexão).
// Anúncios (Google AdMob, intervalo + recompensa): GameAds.swift.
import SwiftUI
import WebKit
import AVFoundation
import UniformTypeIdentifiers

@main
struct MarileoKartApp: App {
    var body: some Scene {
        WindowGroup {
            GameView()
                .ignoresSafeArea()
                .statusBarHidden(true)
                .persistentSystemOverlays(.hidden)
                .background(Color("LaunchBackground"))
        }
    }
}

struct GameView: UIViewControllerRepresentable {
    func makeUIViewController(context: Context) -> GameViewController { GameViewController() }
    func updateUIViewController(_ vc: GameViewController, context: Context) {}
}

final class GameViewController: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    static let scheme = "marileo"
    static let startURL = URL(string: "marileo://localhost/index.html")!
    private var web: WKWebView!
    private lazy var ads = GameAds(host: self) { [weak self] code in
        self?.web?.evaluateJavaScript(code + "; 0", completionHandler: nil)
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        // som do jogo toca mesmo com o botão de silencioso ligado (como os jogos de iPhone em geral)
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .default, options: [])
        try? AVAudioSession.sharedInstance().setActive(true)
        let bg = UIColor(red: 11 / 255, green: 13 / 255, blue: 36 / 255, alpha: 1)
        view.backgroundColor = bg

        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(BundleSchemeHandler(), forURLScheme: Self.scheme)
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.websiteDataStore = .default()
        config.preferences.javaScriptCanOpenWindowsAutomatically = false
        // o jogo usa window.IOSApp.share(texto) para convidar amigos para a sala
        // lang = idioma do aparelho (js/textos.js escolhe português ou inglês); só letras, números e "-"
        let lang = (Locale.preferredLanguages.first ?? "").filter { $0.isASCII && ($0.isLetter || $0.isNumber || $0 == "-") }
        let bridge = "window.IOSApp = { lang: '\(lang)', share: function (t) { window.webkit.messageHandlers.share.postMessage(String(t)); } };"
        config.userContentController.addUserScript(WKUserScript(source: bridge, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        config.userContentController.add(WeakHandler(self), name: "share")
        // anúncios (js/ads.js, provedor "native") e links de patrocinador (depois do portão dos pais)
        config.userContentController.add(WeakHandler(self), name: "ads")
        config.userContentController.add(WeakHandler(self), name: "openurl")

        web = WKWebView(frame: view.bounds, configuration: config)
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        web.isOpaque = false
        web.backgroundColor = bg
        web.scrollView.backgroundColor = bg
        web.scrollView.isScrollEnabled = false
        web.scrollView.bounces = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.allowsBackForwardNavigationGestures = false
        web.allowsLinkPreview = false
        web.navigationDelegate = self
        web.uiDelegate = self
        view.addSubview(web)
        web.load(URLRequest(url: Self.startURL))

        NotificationCenter.default.addObserver(self, selector: #selector(willResignActive),
                                               name: UIApplication.willResignActiveNotification, object: nil)
    }

    override var prefersStatusBarHidden: Bool { true }
    override var prefersHomeIndicatorAutoHidden: Bool { true }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }

    // ligação, notificação, app em segundo plano: pausa a corrida (fora do modo online)
    @objc private func willResignActive() {
        web.evaluateJavaScript("window.app && window.app.screen === 'race' && !(window.app.race && window.app.race.online) && window.app.pause && window.app.pause(); 0", completionHandler: nil)
    }

    // links que saem do jogo (ex.: WhatsApp) abrem fora do app
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url else { return decisionHandler(.cancel) }
        if url.scheme == Self.scheme || url.scheme == "about" || url.scheme == "blob" || url.scheme == "data" {
            return decisionHandler(.allow)
        }
        if action.targetFrame?.isMainFrame ?? true {
            UIApplication.shared.open(url)
            return decisionHandler(.cancel)
        }
        decisionHandler(.allow)
    }

    // se o sistema fechar o motor da página (falta de memória), recarrega o jogo
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        webView.load(URLRequest(url: Self.startURL))
    }

    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        let a = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() })
        present(a, animated: true)
    }

    func userContentController(_ ucc: WKUserContentController, didReceive message: WKScriptMessage) {
        switch message.name {
        case "ads":
            // {action: 'prepare'|'interstitial'|'rewarded', placement, test, childDirected}
            guard let d = message.body as? [String: Any] else { return }
            let action = (d["action"] as? String) ?? (d["type"] as? String) ?? ""
            let test = (d["test"] as? Bool) ?? true
            switch action {
            case "prepare": ads.prepare(test: test)
            case "interstitial": ads.prepare(test: test); ads.showInterstitial()
            case "rewarded": ads.prepare(test: test); ads.showRewarded()
            default: break
            }
        case "openurl":
            guard let s = message.body as? String, let u = URL(string: s),
                  let scheme = u.scheme?.lowercased(), scheme == "https" || scheme == "http" else { return }
            UIApplication.shared.open(u)
        case "share":
            if let text = message.body as? String { share(text) }
        default:
            break
        }
    }

    private func share(_ text: String) {
        let sheet = UIActivityViewController(activityItems: [text], applicationActivities: nil)
        if let pop = sheet.popoverPresentationController { // iPad
            pop.sourceView = view
            pop.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
            pop.permittedArrowDirections = []
        }
        present(sheet, animated: true)
    }
}

// Evita que a página segure o controlador para sempre.
final class WeakHandler: NSObject, WKScriptMessageHandler {
    weak var target: WKScriptMessageHandler?
    init(_ t: WKScriptMessageHandler) { target = t }
    func userContentController(_ ucc: WKUserContentController, didReceive message: WKScriptMessage) {
        target?.userContentController(ucc, didReceive: message)
    }
}

// Entrega os arquivos do jogo guardados no app em marileo://localhost/...
// (um endereço "de verdade" permite módulos JavaScript, salvar progresso e o modo online).
final class BundleSchemeHandler: NSObject, WKURLSchemeHandler {
    private let root = Bundle.main.resourceURL!.appendingPathComponent("www", isDirectory: true)

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return }
        var path = url.path
        if path.isEmpty || path == "/" { path = "/index.html" }
        let file = root.appendingPathComponent(String(path.dropFirst())).standardizedFileURL
        guard file.path.hasPrefix(root.standardizedFileURL.path),
              let data = try? Data(contentsOf: file) else {
            let resp = HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: [:])!
            task.didReceive(resp)
            task.didReceive(Data())
            task.didFinish()
            return
        }
        let resp = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: [
            "Content-Type": Self.mime(for: file.pathExtension),
            "Content-Length": String(data.count),
            "Cache-Control": "no-cache",
            "Access-Control-Allow-Origin": "*",
        ])!
        task.didReceive(resp)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}

    static func mime(for ext: String) -> String {
        switch ext.lowercased() {
        case "html": return "text/html; charset=utf-8"
        case "js", "mjs": return "text/javascript; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "json", "webmanifest": return "application/json"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "svg": return "image/svg+xml"
        case "woff2": return "font/woff2"
        case "woff": return "font/woff"
        case "ttf": return "font/ttf"
        case "m4a": return "audio/mp4"
        case "mp3": return "audio/mpeg"
        default: return UTType(filenameExtension: ext)?.preferredMIMEType ?? "application/octet-stream"
        }
    }
}
