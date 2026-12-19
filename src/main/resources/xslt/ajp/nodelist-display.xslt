<?xml version="1.1" encoding="utf-8"?>
<xsl:stylesheet xmlns       = "http://www.w3.org/1999/xhtml"
                xmlns:xsl   = "http://www.w3.org/1999/XSL/Transform"
                xmlns:ixsl  = "http://saxonica.com/ns/interactiveXSLT"
                xmlns:h     = "http://www.w3.org/1999/xhtml"
                xmlns:js    = "http://saxonica.com/ns/globalJS"
                xmlns:saxon = "http://saxon.sf.net/"
                xmlns:xs    = "http://www.w3.org/2001/XMLSchema"
                xmlns:map   = "http://www.w3.org/2005/xpath-functions/map"
                xmlns:array = "http://www.w3.org/2005/xpath-functions/array"

                exclude-result-prefixes="h ixsl js saxon xs xsl"
                expand-text="yes"
                version="3.0">

    <xsl:output method="html" html-version="5" encoding="utf-8" indent="no"/>

    <xsl:variable name="JSON_INDENTED" as="map(*)">
        <xsl:map>
            <xsl:map-entry key="'method'" select="'json'" />
            <xsl:map-entry key="'indent'" select="true()"  />
        </xsl:map>
    </xsl:variable>

    <xsl:template name="displayNodelist">
        <xsl:param name="nodelistArray" as="array(map(xs:string, item()?))" />

        <xsl:result-document href="#list" method="ixsl:replace-content">
            <div id="nodelist" class="grid">
                <xsl:if test="array:size($nodelistArray) gt 0" >
                    <!-- header row -->
                    <div class="th">#</div>
                    <div class="th">Location</div>
                    <div class="th">Value</div>

                    <xsl:for-each select="$nodelistArray?*" >
                        <div class="td num">{position()}</div>
                        <div class="td">{map:keys(.)}</div>
                        <div class="td">
                            <pre class="json">{serialize(.?*, $JSON_INDENTED)}</pre>
                        </div>
                    </xsl:for-each>
                </xsl:if>
            </div>
        </xsl:result-document>
    </xsl:template>

</xsl:stylesheet>
