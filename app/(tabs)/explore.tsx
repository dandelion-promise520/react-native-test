import { Image } from "expo-image";
import { Platform, StyleSheet } from "react-native";

import { Collapsible } from "@/components/Collapsible";
import { ExternalLink } from "@/components/ExternalLink";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { IconSymbol } from "@/components/ui/IconSymbol";

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">探索</ThemedText>
      </ThemedView>
      <ThemedText>这个应用程序包括示例代码，以帮助您开始。</ThemedText>
      <Collapsible title="基于文件的路由">
        <ThemedText>
          这个应用程序有两个屏幕:{" "}
          <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText>{" "}
          和{" "}
          <ThemedText type="defaultSemiBold">app/(tabs)/explore.tsx</ThemedText>
        </ThemedText>
        <ThemedText>
          布局文件在{" "}
          <ThemedText type="defaultSemiBold">app/(tabs)/_layout.tsx</ThemedText>{" "}
          设置TAB导航器。
        </ThemedText>
        <ExternalLink href="https://docs.expo.dev/router/introduction">
          <ThemedText type="link">学习更多</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="安卓， iOS, 和 web 支持">
        <ThemedText>
          你可以在Android、iOS和web上打开这个项目。打开 网页版，按{" "}
          <ThemedText type="defaultSemiBold">w</ThemedText> 在终端 运行此项目。
        </ThemedText>
      </Collapsible>
      <Collapsible title="图像">
        <ThemedText>
          对于静态图像，可以使用{" "}
          <ThemedText type="defaultSemiBold">@2x</ThemedText> 与{" "}
          <ThemedText type="defaultSemiBold">@3x</ThemedText>{" "}
          后缀以提供不同屏幕密度的文件
        </ThemedText>
        <Image
          source={require("@/assets/images/react-logo.png")}
          style={{ alignSelf: "center" }}
        />
        <ExternalLink href="https://reactnative.dev/docs/images">
          <ThemedText type="link">学习更多</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="自定义样式">
        <ThemedText>
          打开 <ThemedText type="defaultSemiBold">app/_layout.tsx</ThemedText>{" "}
          看看如何加载{" "}
          <ThemedText style={{ fontFamily: "SpaceMono" }}>
            自定义样式，就像这里。
          </ThemedText>
        </ThemedText>
        <ExternalLink href="https://docs.expo.dev/versions/latest/sdk/font">
          <ThemedText type="link">学习更多</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="明暗模式组件">
        <ThemedText>
          该模板支持明暗模式。 这个{" "}
          <ThemedText type="defaultSemiBold">useColorScheme()</ThemedText>{" "}
          钩子函数让您检查用户当前的配色方案是什么，等等
          你可以相应地调整UI颜色。
        </ThemedText>
        <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
          <ThemedText type="link">学习更多</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="动画">
        <ThemedText>
          这个模板包含了一个动画组件的例子。 这个{" "}
          <ThemedText type="defaultSemiBold">
            components/HelloWave.tsx
          </ThemedText>{" "}
          组件使用强大的{" "}
          <ThemedText type="defaultSemiBold">
            react-native-reanimated
          </ThemedText>{" "}
          库创建一个挥手的手动画。
        </ThemedText>
        {Platform.select({
          ios: (
            <ThemedText>
              The{" "}
              <ThemedText type="defaultSemiBold">
                components/ParallaxScrollView.tsx
              </ThemedText>{" "}
              component provides a parallax effect for the header image.
            </ThemedText>
          ),
        })}
      </Collapsible>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
