diff --git a/src/main.tsx b/src/main.tsx
new file mode 100644
index 0000000000000000000000000000000000000000..d4e1491090750d59a38198ae6fb89e929263741d
--- /dev/null
+++ b/src/main.tsx
@@ -0,0 +1,12 @@
+declare const ReactDOM: any;
+declare const React: any;
+declare const App: any;
+
+const rootElement = document.getElementById('root');
+if (rootElement) {
+  ReactDOM.createRoot(rootElement).render(
+    <React.StrictMode>
+      <App />
+    </React.StrictMode>,
+  );
+}
