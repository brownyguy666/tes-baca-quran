/**
 * Fetch all rows from a Supabase query by paginating in chunks of 1000,
 * preventing silent truncation when a table exceeds PostgREST's default max-rows limit.
 *
 * @param {(from: number, to: number) => Promise<{ data: any[], error: any }>} queryPageFn
 * @param {number} [chunkSize=1000]
 * @returns {Promise<{ data: any[], error: any }>}
 */
export async function fetchAllRows(queryPageFn, chunkSize = 1000) {
  const all = []
  let from = 0

  while (true) {
    const to = from + chunkSize - 1
    const { data, error } = await queryPageFn(from, to)
    if (error) return { data: all, error }
    if (!data || data.length === 0) break
    all.push(...data)
    if (data.length < chunkSize) break
    from += chunkSize
  }

  return { data: all, error: null }
}

/**
 * Return local YYYY-MM-DD date string (avoids UTC shift in WIB/WITA/WIT).
 * @param {Date} [date=new Date()]
 * @returns {string}
 */
export function getLocalTodayDate(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}
