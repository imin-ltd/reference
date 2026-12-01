// This page uses a newer Swagger UI than the Events API pages (which use
// lib/swagger-ui-bundle.js, v3.18.2). The Facilities API spec has multiple
// named response examples, which need Swagger UI v3.23 or later to be shown.
document.write(
  '<script src="//reference.imin.co/lib/swagger-ui-5.34.1/swagger-ui-bundle.js" charset="utf-8"></script>');
document.write(
  '<link rel="stylesheet" type="text/css" href="//reference.imin.co/lib/swagger-ui-5.34.1/swagger-ui.css">');
document.write(
  '<div id="imin-swagger-ui-embed" style="width:100%">\n' +
  '</div>');
document.write(
  '<script>\n' +
  '  // Build a system\n' +
  '  var ui = window.SwaggerUIBundle({\n' +
  '    url: "https://search.imin.co/facilities-api/v2/spec.yaml",\n' +
  '    dom_id: "#imin-swagger-ui-embed",\n' +
  '    presets: [\n' +
  '      SwaggerUIBundle.presets.apis\n' +
  '    ],\n' +
  '  });\n' +
  '  window.iminSwaggerUiEmbed = ui;\n' +
  '</script>');
