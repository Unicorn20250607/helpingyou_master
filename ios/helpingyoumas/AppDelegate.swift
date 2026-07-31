import UIKit

class SplashViewController: UIViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        
        // 设置过渡页背景（与 LaunchScreen 一致，避免闪烁）
        view.backgroundColor = .white
        
        // 延迟 1.5 秒后进入主界面
      DispatchQueue.main.asyncAfter(deadline: .now() + 3.0) { [weak self] in
            self?.navigateToMainScreen()
        }
    }
    
    // 跳转到主界面
    private func navigateToMainScreen() {
        // 方式1：如果使用 Storyboard 管理主界面
        if let mainVC = UIStoryboard(name: "Main", bundle: nil).instantiateInitialViewController() {
            UIApplication.shared.keyWindow?.rootViewController = mainVC
        }
        
        // 方式2：如果是代码创建的主界面（如 React Native 的根视图）
        // let mainVC = MainViewController()
        // UIApplication.shared.keyWindow?.rootViewController = mainVC
    }
}
