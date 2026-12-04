<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    <xsl:output method="html" encoding="UTF-8"/>
    <xsl:template match="/">
        <html>
            <head>
                <title>Our Collection - The Reading Corner</title>
                <link rel="stylesheet" href="style.css"/>
            </head>
            <body>
                <main>
                    <section>
                        <h2>Our Collection of Books</h2>
                        <table>
                            <tr>
                                <th>Title</th>
                                <th>Author</th>
                                <th>Genre</th>
                                <th>Price</th>
                                <th>ISBN</th>
                            </tr>
                            <xsl:for-each select="bookstore/book">
                                <tr>
                                    <td><xsl:value-of select="title"/></td>
                                    <td><xsl:value-of select="author"/></td>
                                    <td><xsl:value-of select="genre"/></td>
                                    <td><xsl:value-of select="price"/></td>
                                    <td><xsl:value-of select="ISBN"/></td>
                                </tr>
                            </xsl:for-each>
                        </table>
                    </section>
                    <p>
                        <a href="index.html">Return to Home</a>
                    </p>
                </main>
            </body>
        </html>
    </xsl:template>
</xsl:stylesheet>
