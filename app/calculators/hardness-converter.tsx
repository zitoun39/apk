213
214
215
216
217
218
219
220
221
222
223
224
225
226
227
228
229
230
231
232
233
234
235
236
237
238
239
240
241
242
243
244
245
246
247
248
249
250
251
252
253
254
255
256
257
258
259
260
261
262
263
264
265
266
267
268
269
270
271
272
273
274
275
276
277
import React, { useEffect } from "react";
    backgroundColor: "#f9fafb",
  },
  unitOptionSelected: {
    borderColor: "#0891b2",
    backgroundColor: "#f0f9ff",
  },
  unitOptionText: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    fontWeight: "500",
  },
  unitOptionTextSelected: {
    color: "#0891b2",
    fontWeight: "600",
  },
  resultGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  resultItem: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: "#f0f9ff",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#0891b2",
  },
  resultLabel: {
    fontSize: 12,
    color: "#0891b2",
    fontWeight: "600",
    marginBottom: 4,
    textAlign: "center",
  },
  resultValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0891b2",
    textAlign: "center",
  },
  infoSection: {
    backgroundColor: "#fef3c7",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#92400e",
    marginBottom: 12,
    textAlign: "right",
  },
  infoText: {
    fontSize: 14,
    color: "#92400e",
    marginBottom: 8,
    textAlign: "right",
    lineHeight: 20,
  },
});