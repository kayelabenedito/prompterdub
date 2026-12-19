import UIKit
import AVFoundation
import Capacitor

class AppDelegate: NSObject, UIApplicationDelegate {
    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        configureAudioSession()
        return true
    }

    /// Record like the Camera app: "video recording" mode tunes the iPhone microphones for capturing
    /// a scene, instead of the voice-call processing that makes the sound metallic.
    private func configureAudioSession() {
        let session = AVAudioSession.sharedInstance()
        do {
            try session.setCategory(.playAndRecord, mode: .videoRecording,
                                    options: [.defaultToSpeaker, .allowBluetoothA2DP, .allowBluetoothHFP])
            try session.setPreferredSampleRate(48_000)
            try session.setPreferredInputNumberOfChannels(min(2, session.maximumInputNumberOfChannels))
            try session.setActive(true)
        } catch {
            print("[PrompterDub] audio session:", error)
        }
    }

    func application(
        _ application: UIApplication,
        configurationForConnecting connectingSceneSession: UISceneSession,
        options: UIScene.ConnectionOptions
    ) -> UISceneConfiguration {
        let configuration = UISceneConfiguration(name: nil, sessionRole: connectingSceneSession.role)
        configuration.delegateClass = SceneDelegate.self
        return configuration
    }

    func application(
        _ application: UIApplication,
        supportedInterfaceOrientationsFor window: UIWindow?
    ) -> UIInterfaceOrientationMask {
        ApplicationDelegateProxy.shared.application(application, supportedInterfaceOrientationsFor: window)
    }
}
